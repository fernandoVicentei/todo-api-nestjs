import { Controller, Get } from '@nestjs/common';
import { TaskStatusService } from './task-status.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TaskStatusResponseDto } from './dto/task-status.dto';

@ApiTags('Tasks Status')
@Controller('task-status')
export class TaskStatusController {
  constructor(private readonly service: TaskStatusService) {}
  @Get()
  @ApiOperation({ summary: 'Listar estados de tareas' })
  @ApiResponse({
    status: 200,
    description: 'Lista de estados',
    type: TaskStatusResponseDto,
    isArray: true,
  })
  findAll(): TaskStatusResponseDto[] {
    return this.service.findAll();
  }
}
