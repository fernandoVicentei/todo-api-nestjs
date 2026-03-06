import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schema/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import {
  TASK_STATUSES,
  TaskStatusEnum,
} from '../task-status/constants/task-status.constants';
import { TASK_MESSAGES } from './constants/task-messages.constants';
import { format } from 'date-fns';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(dto: CreateTaskDto) {
    await this.validateUniqueCode(dto.code);
    const task = await this.taskModel.create({
      ...dto,
      statusId: TaskStatusEnum.CREADO,
    });
    const status = TASK_STATUSES.find((s) => s.id === task.statusId);
    return {
      ...task.toObject(),
      status,
      createdAt: format(task.createdAt, 'dd/MM/yyyy HH:mm:ss'),
      updatedAt: format(task.updatedAt, 'dd/MM/yyyy HH:mm:ss'),
    };
  }

  private async validateUniqueCode(code: string) {
    const existingTask = await this.taskModel.findOne({ code }).exec();
    if (existingTask) {
      throw new BadRequestException(TASK_MESSAGES.TASK_CODE_EXISTS);
    }
  }

  async findAll(filters?: { statusId?: TaskStatusEnum; search?: string }) {
    const query: Record<string, any> = {};
    if (filters?.statusId) {
      query.statusId = filters.statusId;
    }
    if (filters?.search) {
      query.$or = [
        { title: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } },
      ];
    }
    const [tasks, total] = await Promise.all([
      this.taskModel.find(query).sort({ updatedAt: -1 }).exec(),
      this.taskModel.countDocuments(query).exec(),
    ]);
    const tasksWithStatus = tasks.map((task) => {
      const status = TASK_STATUSES.find((s) => s.id === task.statusId);
      const { statusId, createdAt, updatedAt, ...rest } = task.toObject();
      return {
        ...rest,
        status: status || { id: statusId, name: 'Desconocido' },
        createdAt: createdAt ? format(createdAt, 'dd/MM/yyyy HH:mm:ss') : null,
        updatedAt: updatedAt ? format(updatedAt, 'dd/MM/yyyy HH:mm:ss') : null,
      };
    });
    return {
      total,
      tasks: tasksWithStatus,
    };
  }

  async findOne(id: string) {
    const task = await this.taskModel.findById(id).exec();
    if (!task) throw new NotFoundException(TASK_MESSAGES.TASK_NOT_FOUND);
    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    const updated = await this.taskModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!updated) throw new NotFoundException(TASK_MESSAGES.TASK_NOT_FOUND);
    const status = TASK_STATUSES.find((s) => s.id === updated.statusId);
    return {
      ...updated.toObject(),
      status,
      createdAt: format(updated.createdAt, 'dd/MM/yyyy HH:mm:ss'),
      updatedAt: format(updated.updatedAt, 'dd/MM/yyyy HH:mm:ss'),
    };
  }

  async updateStatus(id: string, dto: UpdateTaskStatusDto) {
    const task = await this.findTaskOrFail(id);

    this.validateStatusChange(task, dto.statusId);

    task.statusId = dto.statusId;
    await task.save();

    const status = TASK_STATUSES.find((s) => s.id === task.statusId);

    return {
      ...task.toObject(),
      status,
      createdAt: format(task.createdAt, 'dd/MM/yyyy HH:mm:ss'),
      updatedAt: format(task.updatedAt, 'dd/MM/yyyy HH:mm:ss'),
    };
  }

  private validateStatusChange(
    task: TaskDocument,
    newStatus: TaskStatusEnum,
  ): void {
    this.ensureTaskIsNotCompleted(task);
    this.ensureStatusIsDifferent(task, newStatus);
    this.ensureStatusExists(newStatus);
  }

  private async findTaskOrFail(id: string): Promise<TaskDocument> {
    const task = await this.taskModel.findById(id).exec();

    if (!task) {
      throw new NotFoundException(TASK_MESSAGES.TASK_NOT_FOUND);
    }

    return task;
  }

  private ensureTaskIsNotCompleted(task: TaskDocument): void {
    if (task.statusId === TaskStatusEnum.FINALIZADO) {
      throw new BadRequestException(TASK_MESSAGES.TASK_ALREADY_COMPLETED);
    }
  }

  private ensureStatusIsDifferent(
    task: TaskDocument,
    newStatus: TaskStatusEnum,
  ): void {
    if (task.statusId === newStatus) {
      throw new BadRequestException(TASK_MESSAGES.TASK_STATUS_SAME_AS_CURRENT);
    }
  }

  private ensureStatusExists(newStatus: TaskStatusEnum): void {
    const exists = TASK_STATUSES.some((status) => status.id === newStatus);

    if (!exists) {
      throw new BadRequestException(TASK_MESSAGES.TASK_STATUS_INVALID);
    }
  }
}
