import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { NestExpressApplication } from '@nestjs/platform-express';
import { TaskStatusModule } from './task-status.module';
import { TASK_STATUSES } from './constants/task-status.constants';

describe('TaskStatusController (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [TaskStatusModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/task-status (GET) should return all task statuses', async () => {
    const response = await request(app.getHttpServer()).get('/task-status');
    expect(response.status).toBe(200);
    expect(response.body).toEqual(TASK_STATUSES);
  });
});
