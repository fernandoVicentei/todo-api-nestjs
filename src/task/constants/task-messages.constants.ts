export const TASK_MESSAGES = {
  TASK_CODE_EXISTS: 'El código de la tarea ya existe',
  TASK_NOT_FOUND: 'La tarea no fue encontrada',
  TASK_ALREADY_COMPLETED: 'La tarea ya fue completada y no puede modificarse',
  TASK_STATUS_INVALID: 'El estado proporcionado no es válido',
  TASK_STATUS_SAME_AS_CURRENT:
    'El estado enviado es igual al estado actual de la tarea',
  TASK_STATUS_INVALID_TRANSITION:
    'No se puede cambiar directamente de CREADO a FINALIZADO',
};

export const TASK_MESSAGES_ERRORS_DTO = {
  TASK_TITLE_EMPTY: 'El título de la tarea es obligatoria',
  TASK_DESCRIPTION_EMPTY: 'La descripción de la tarea es obligatoria',
  TASK_CODE_EMPTY: 'El código de la tarea es obligatoria',
  TASK_STATUS_EMPTY: 'El estado de la tarea es obligatoria',
  TASK_STATUS_INVALID: 'El estado proporcionado no es válido',
  TASK_STATUS_NUMERIC: 'El estado debe ser un número entero',
  TASK_DESCRIPTION_EMPTY_OPTIONAL:
    'La descripción de la tarea no debe estar vacía',
  TASK_TITLE_EMPTY_OPTIONAL: 'El título de la tarea no debe estar vacía',
};
