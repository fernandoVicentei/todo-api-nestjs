import { Test, TestingModule } from '@nestjs/testing';
import { MongooseModule } from '@nestjs/mongoose';

import { TasksController } from './task.controller';
import { TasksService } from './task.service';
import { Task, TaskSchema } from './schema/task.schema';
import { TaskStatusEnum } from '../task-status/constants/task-status.constants';
import { MongooseHelper } from '../../test/helpers/mongoose-helper';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request, { Response } from 'supertest';

interface TaskResponse {
  _id: string;
  title: string;
  status: {
    id: number;
    name: string;
  };
}

describe('TasksController (Integration)', () => {
  let controller: TasksController;
  const mongoServer = MongooseHelper.createServer();
  let app: INestApplication;
  beforeAll(async () => {
    const uri = await MongooseHelper.setup(await mongoServer);

    const module: TestingModule = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(uri),
        MongooseModule.forFeature([
          {
            name: Task.name,
            schema: TaskSchema,
          },
        ]),
      ],
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
    controller = module.get<TasksController>(TasksController);
  });

  afterAll(async () => {
    await app.close();
    await MongooseHelper.disconnect(await mongoServer);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all tasks from fixtures', async () => {
    const response: Response = await request(app.getHttpServer())
      .get('/tasks')
      .expect(200);
    const result = response.body as { total: number; tasks: TaskResponse[] };
    expect(result.total).toBe(6);
    expect(result.tasks).toHaveLength(6);
  });

  it('should filter tasks by statusId', async () => {
    const response: Response = await request(app.getHttpServer())
      .get('/tasks')
      .query({ statusId: TaskStatusEnum.CREADO })
      .expect(200);
    const body = response.body as { total: number; tasks: TaskResponse[] };
    expect(body.total).toBe(4);
    expect(
      body.tasks.every(
        (task) => (task.status.id as TaskStatusEnum) === TaskStatusEnum.CREADO,
      ),
    ).toBe(true);
  });

  it('should filter tasks by search text', async () => {
    const response: Response = await request(app.getHttpServer())
      .get('/tasks')
      .query({ search: 'xyz' })
      .expect(200);

    const result = response.body as { total: number; tasks: TaskResponse[] };

    expect(result.total).toBe(1);
    expect(result.tasks[0].title).toContain('xyz');
  });

  it('should update task status successfully', async () => {
    const idTaskUpdate = '64f000000000000000000001';
    const dto: UpdateTaskStatusDto = {
      statusId: TaskStatusEnum.EN_CURSO,
    };

    const response: Response = await request(app.getHttpServer())
      .patch(`/tasks/${idTaskUpdate.toString()}/status`)
      .send(dto)
      .expect(200);
    const result = response.body as TaskResponse;
    expect(result._id).toBe(idTaskUpdate);
    expect(result.status.id).toBe(TaskStatusEnum.EN_CURSO);
  });

  it('should throw NotFoundException if task does not exist', async () => {
    const dto: UpdateTaskStatusDto = {
      statusId: TaskStatusEnum.EN_CURSO,
    };
    const response = await request(app.getHttpServer())
      .patch(`/tasks/63b3f9f9f9f9f9f9f9f9f9f9/status`)
      .send(dto);
    expect(response.statusCode).toBe(404);
  });

  it('should return 400 if status is the same', async () => {
    const idTaskUpdate = '64f000000000000000000002';
    const dto: UpdateTaskStatusDto = {
      statusId: TaskStatusEnum.CREADO,
    };

    await request(app.getHttpServer())
      .patch(`/tasks/${idTaskUpdate.toString()}/status`)
      .send(dto)
      .expect(400);
  });

  it('should return 400 when sending empty fields for update', async () => {
    const idTask = '64f000000000000000000002';
    const invalidUpdate = {
      title: ' ',
    };
    await request(app.getHttpServer())
      .put(`/tasks/${idTask.toString()}`)
      .send(invalidUpdate)
      .expect(400);
  });

  it('should return 404 not found  when sending id invalid for update', async () => {
    const invalidIdTask = '64f000000000000000000000';
    const validUpdate = {
      title: 'Actualizacion de tests',
    };
    await request(app.getHttpServer())
      .put(`/tasks/${invalidIdTask}`)
      .send(validUpdate)
      .expect(404);
  });

  it('should return 200 when sending fields for update', async () => {
    const idTask = '64f000000000000000000001';
    const validUpdate = {
      title: 'Actualizacion de tests',
    };

    await request(app.getHttpServer())
      .put(`/tasks/${idTask.toString()}`)
      .send(validUpdate)
      .expect(200);
  });
});
