export const TASK_FIXTURES_ARRAY = {
  createTask: {
    title: 'Testing usando mongodb memory',
    description: 'Pruebas con entorno simulado',
    code: 'ref-create22',
  },
  tasksStatusCreated: [
    {
      title: 'Testing usando mongodb memory',
      description: 'Pruebas con entorno simulado',
      code: 'ref-create',
      status: {
        id: 1,
        name: 'CREADO',
      },
    },
    {
      title: 'Testing usando querys',
      code: 'ref1',
      status: {
        id: 1,
        name: 'CREADO',
      },
    },
    {
      title: 'Test para busquedas por textos xyz',
      code: 'ref-test1',
      status: {
        id: 1,
        name: 'CREADO',
      },
    },
    {
      title: 'Test para busquedas por textos 2',
      code: 'ref-test2',
      status: {
        id: 1,
        name: 'CREADO',
      },
    },
  ],
  searchTasks: [
    {
      title: 'Test para busquedas por textos xyz',
      code: 'ref-test1',
      statusId: 1,
    },
    {
      title: 'Test para busquedas por textos 2',
      code: 'ref-test2',
      statusId: 1,
    },
  ],
};
