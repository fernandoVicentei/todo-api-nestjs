import { ApiProperty } from '@nestjs/swagger';
import { TaskDtoDescriptions } from '../constants/task-label.constants';
import { IsString, IsNotEmpty } from 'class-validator';
import { TASK_MESSAGES_ERRORS_DTO } from '../constants/task-messages.constants';

export class CreateTaskDto {
  @ApiProperty({ description: TaskDtoDescriptions.TITLE })
  @IsString()
  @IsNotEmpty({ message: TASK_MESSAGES_ERRORS_DTO.TASK_TITLE_EMPTY })
  title: string;

  @ApiProperty({ description: TaskDtoDescriptions.DESCRIPTION })
  @IsString()
  @IsNotEmpty({ message: TASK_MESSAGES_ERRORS_DTO.TASK_DESCRIPTION_EMPTY })
  description: string;

  @ApiProperty({ description: TaskDtoDescriptions.CODE })
  @IsString()
  @IsNotEmpty({ message: TASK_MESSAGES_ERRORS_DTO.TASK_CODE_EMPTY })
  code: string;
}
