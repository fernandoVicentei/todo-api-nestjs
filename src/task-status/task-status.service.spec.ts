import { Test, TestingModule } from '@nestjs/testing';
import { TaskStatusService } from './task-status.service';
import {
  TASK_STATUSES,
  TaskStatusEnum,
} from './constants/task-status.constants';

describe('TaskStatusService', () => {
  let service: TaskStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TaskStatusService],
    }).compile();

    service = module.get<TaskStatusService>(TaskStatusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll should return all task statuses', () => {
    const result = service.findAll();
    expect(result).toEqual([
      { id: TaskStatusEnum.CREADO, name: 'CREADO' },
      { id: TaskStatusEnum.EN_CURSO, name: 'EN CURSO' },
      { id: TaskStatusEnum.FINALIZADO, name: 'FINALIZADO' },
    ]);
    expect(result).toHaveLength(TASK_STATUSES.length);
  });
});
