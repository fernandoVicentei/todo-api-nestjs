import { ApiProperty } from '@nestjs/swagger';
import { TaskStatusEnum } from '../constants/task-status.constants';

export class TaskStatusResponseDto {
  @ApiProperty({
    enum: TaskStatusEnum,
    example: TaskStatusEnum.CREADO,
  })
  id: TaskStatusEnum;

  @ApiProperty({
    example: 'CREADO',
  })
  name: string;
}
