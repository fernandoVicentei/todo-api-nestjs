import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import {
  TASK_STATUSES,
  TaskStatusEnum,
} from '../../task-status/constants/task-status.constants';
export type TaskDocument = HydratedDocument<Task>;

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true, unique: true })
  code: string;

  @Prop({
    type: Number,
    enum: TASK_STATUSES.map((s) => s.id),
    default: TaskStatusEnum.CREADO,
  })
  statusId: TaskStatusEnum;

  createdAt: Date;
  updatedAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
