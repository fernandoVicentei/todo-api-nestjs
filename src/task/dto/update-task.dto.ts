import { ApiPropertyOptional } from '@nestjs/swagger';
import { TaskStatusEnum } from '../../task-status/constants/task-status.constants';
import { TaskDtoDescriptions } from '../constants/task-label.constants';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { TASK_MESSAGES_ERRORS_DTO } from '../constants/task-messages.constants';
import { Transform } from 'class-transformer';

export class UpdateTaskDto {
  @ApiPropertyOptional({ description: TaskDtoDescriptions.TITLE })
  @IsOptional()
  @IsString()
  @IsNotEmpty({
    message: TASK_MESSAGES_ERRORS_DTO.TASK_TITLE_EMPTY_OPTIONAL,
  })
  @Transform(({ value }: { value: string }) => value?.trim())
  title?: string;

  @ApiPropertyOptional({ description: TaskDtoDescriptions.DESCRIPTION })
  @IsOptional()
  @IsString()
  @IsNotEmpty({
    message: TASK_MESSAGES_ERRORS_DTO.TASK_DESCRIPTION_EMPTY_OPTIONAL,
  })
  @Transform(({ value }: { value: string }) => value?.trim())
  description?: string;

  @ApiPropertyOptional({
    description: TaskDtoDescriptions.ID_STATUS,
    enum: TaskStatusEnum,
  })
  @IsOptional()
  @Transform(({ value }: { value: string | number }) => {
    return typeof value === 'string' ? Number(value) : value;
  })
  @IsEnum(TaskStatusEnum, {
    message: TASK_MESSAGES_ERRORS_DTO.TASK_STATUS_INVALID,
  })
  statusId?: TaskStatusEnum;
}
