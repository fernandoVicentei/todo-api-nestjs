import { Injectable } from '@nestjs/common';
import { TASK_STATUSES } from './constants/task-status.constants';
import { TaskStatusResponseDto } from './dto/task-status.dto';

@Injectable()
export class TaskStatusService {
  findAll(): TaskStatusResponseDto[] {
    return TASK_STATUSES.map((s) => ({
      id: s.id,
      name: s.name,
    }));
  }
}
