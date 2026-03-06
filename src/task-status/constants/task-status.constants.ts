import { TaskStatusResponseDto } from '../dto/task-status.dto';

export enum TaskStatusEnum {
  CREADO = 1,
  EN_CURSO = 2,
  FINALIZADO = 3,
}

export const TASK_STATUSES: TaskStatusResponseDto[] = [
  { id: TaskStatusEnum.CREADO, name: 'CREADO' },
  { id: TaskStatusEnum.EN_CURSO, name: 'EN CURSO' },
  { id: TaskStatusEnum.FINALIZADO, name: 'FINALIZADO' },
];

export const TASK_STATUS_TRANSITIONS: Record<number, number[]> = {
  [TaskStatusEnum.CREADO]: [TaskStatusEnum.EN_CURSO],
  [TaskStatusEnum.EN_CURSO]: [TaskStatusEnum.CREADO, TaskStatusEnum.FINALIZADO],
  [TaskStatusEnum.FINALIZADO]: [],
};
