import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { TaskStatusEnum } from '../../task-status/constants/task-status.constants';
import { TaskDtoDescriptions } from '../constants/task-label.constants';
import { TASK_MESSAGES_ERRORS_DTO } from '../constants/task-messages.constants';
import { Type } from 'class-transformer';

export class UpdateTaskStatusDto {
  @ApiProperty({
    description: TaskDtoDescriptions.NEW_STATUS,
    enum: TaskStatusEnum,
    example: TaskStatusEnum.CREADO,
  })
  @IsNotEmpty({ message: TASK_MESSAGES_ERRORS_DTO.TASK_STATUS_EMPTY })
  @Type(() => Number)
  @IsNumber(
    { allowNaN: false, maxDecimalPlaces: 0 },
    { message: TASK_MESSAGES_ERRORS_DTO.TASK_STATUS_NUMERIC },
  )
  @IsEnum(TaskStatusEnum, {
    message: TASK_MESSAGES_ERRORS_DTO.TASK_STATUS_INVALID,
  })
  statusId: TaskStatusEnum;
}
