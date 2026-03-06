import { Test, TestingModule } from '@nestjs/testing';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { TasksService } from '../../src/task/task.service';
import { Task, TaskSchema } from '../../src/task/schema/task.schema';
import { TaskStatusEnum } from '../../src/task-status/constants/task-status.constants';
import { MongooseHelper } from '../../test/helpers/mongoose-helper';
import { CreateTaskDto } from './dto/create-task.dto';
import { TASK_FIXTURES_ARRAY } from '../../test/fixtures/tasks.constants';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TASK_MESSAGES } from './constants/task-messages.constants';

describe('TasksService (Integration)', () => {
  let service: TasksService;
  let taskModel: Model<Task>;
  const mongoServer = MongooseHelper.createServer();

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
      providers: [TasksService],
    }).compile();

    service = module.get<TasksService>(TasksService);
    taskModel = module.get<Model<Task>>(getModelToken(Task.name));
  });

  afterAll(async () => {
    await MongooseHelper.disconnect(await mongoServer);
  });

  it('should create a task with default status', async () => {
    const createDto: CreateTaskDto = TASK_FIXTURES_ARRAY.createTask;

    const result = await service.create(createDto);

    expect(result.title).toBe(createDto.title);
    expect(result.statusId).toBe(TaskStatusEnum.CREADO);

    const stored = await taskModel.findOne({ code: createDto.code });
    expect(stored).not.toBeNull();
    expect(stored?.statusId).toBe(TaskStatusEnum.CREADO);

    await taskModel.deleteOne({ code: createDto.code });
  });

  it('should return all tasks from fixtures', async () => {
    const result = await service.findAll();

    expect(result.total).toBe(6);
    expect(result.tasks).toHaveLength(6);
  });

  it('should filter tasks by statusId', async () => {
    const result = await service.findAll({
      statusId: TaskStatusEnum.CREADO,
    });

    expect(result.total).toBe(4);
    result.tasks.forEach((task) =>
      expect(task.status.id).toBe(TaskStatusEnum.CREADO),
    );
  });

  it('should filter tasks by search', async () => {
    const result = await service.findAll({
      search: 'xyz',
    });

    expect(result.total).toBe(1);
    expect(result.tasks[0].title).toContain('xyz');
  });

  it('should update task status successfully', async () => {
    const dto: UpdateTaskStatusDto = { statusId: TaskStatusEnum.EN_CURSO };
    const taskId = '64f000000000000000000001';
    const result = await service.updateStatus(taskId.toString(), dto);
    expect(result.statusId).toBe(dto.statusId);
  });

  it('should throw BadRequestException if statusId does not exist', async () => {
    const task = await taskModel.findOne({ statusId: TaskStatusEnum.CREADO });
    const dto: UpdateTaskStatusDto = {
      statusId: 999 as unknown as TaskStatusEnum,
    };
    await expect(
      service.updateStatus(task!._id.toString(), dto),
    ).rejects.toThrow(BadRequestException);
  });

  it('should throw NotFoundException if task does not exist', async () => {
    const dto: UpdateTaskStatusDto = { statusId: TaskStatusEnum.EN_CURSO };
    await expect(
      service.updateStatus('63b3f9f9f9f9f9f9f9f9f9f9', dto),
    ).rejects.toThrow(NotFoundException);
  });

  it('should throw BadRequestException if task is already FINALIZADO', async () => {
    const taskId = '64f000000000000000000006';
    const dto: UpdateTaskStatusDto = { statusId: TaskStatusEnum.CREADO };
    await expect(service.updateStatus(taskId.toString(), dto)).rejects.toThrow(
      BadRequestException,
    );
  });

  it('should throw BadRequestException if task status is same as current', async () => {
    const taskId = '64f000000000000000000002';
    const dto: UpdateTaskStatusDto = { statusId: TaskStatusEnum.CREADO };

    await expect(service.updateStatus(taskId.toString(), dto)).rejects.toThrow(
      BadRequestException,
    );
  });

  it('should throw NotFoundException if task does not exist', async () => {
    const dto: UpdateTaskStatusDto = {
      statusId: TaskStatusEnum.EN_CURSO,
    };

    await expect(
      service.updateStatus('64f000000000000000000000', dto),
    ).rejects.toThrow(NotFoundException);
  });

  it('should update task status successfully', async () => {
    const taskId = '64f000000000000000000004';

    const result2 = await service.updateStatus(taskId.toString(), {
      statusId: TaskStatusEnum.EN_CURSO,
    });

    expect(result2.statusId).toBe(TaskStatusEnum.EN_CURSO);
  });

  it('should update a task successfully', async () => {
    const idTask = '64f000000000000000000001';
    const dto: UpdateTaskDto = {
      title: 'Updated title',
    };

    const result = await service.update(idTask.toString(), dto);
    expect(result._id.toString()).toBe(idTask.toString());
    expect(result.title).toBe(dto.title);
  });

  it('should throw NotFoundException if task does not exist', async () => {
    const nonExistingId = '64f000000000000000000000';

    const dto: UpdateTaskDto = {
      title: 'Updated title',
    };

    await expect(service.update(nonExistingId, dto)).rejects.toThrow(
      NotFoundException,
    );

    await expect(service.update(nonExistingId, dto)).rejects.toThrow(
      TASK_MESSAGES.TASK_NOT_FOUND,
    );
  });
});
