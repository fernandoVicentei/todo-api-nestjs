# TO-DO – API REST

##  OBJETIVO

Crear una **API REST** que funcione como medio para guardar la información de las tareas, permitiendo realizar las siguientes operaciones:

- **Listar tareas**
- **Crear tareas**
- **Editar tareas**
- **Eliminar tareas**

---

##  TECNOLOGÍAS UTILIZADAS

- **NestJS**
- **MongoDB**
- **Mongoose**

---

##  CONFIGURAR BASE DE DATOS

1. Instalar **MongoDB** desde la página oficial:
   - https://www.mongodb.com/try/download/community

2. Crear una base de datos usando:
   - **Terminal**, o
   - **MongoDB Compass** (interfaz gráfica recomendada)

###  Configuración de la base de datos

- **Nombre de la base de datos:**
  ```text
  todo-list-thinkin
  ```

- **Host y puerto:**
  MongoDB viene configurado por defecto (`localhost:27017`), no es necesario modificar estos valores.

---

##  CONFIGURAR ENTORNO NEST JS

Una vez clonado el proyecto, ejecutar los siguientes comandos:

```bash
npm install
```

> Instala todas las dependencias necesarias del proyecto.

```bash
npm run start
```

> Levanta el servidor backend de forma local.  
> Una vez iniciado, las APIs estarán disponibles para su uso.

---

##  LISTADO DE APIS (LOCALHOST)

###  POST – CREAR TAREA

**Endpoint**
```http
POST http://localhost:3000/tasks
```

**Body**
```json
{
  "title": "Reunion",
  "description": "Reunión de devs",
  "status": "CREADO"
}
```

---

###  GET – LISTAR TAREAS

**Endpoint**
```http
GET http://localhost:3000/tasks
```

---

###  PUT – ACTUALIZAR TAREA

**Endpoint**
```http
PUT http://localhost:3000/tasks/:id
```

**Body**
```json
{
  "status": "EN_CURSO"
}
```

 **Nota:**  
El `:id` corresponde al `_id` generado por MongoDB (**ObjectId**).


##  ESTADOS DE TAREA DISPONIBLES

- `CREADO`
- `EN_CURSO`
- `FINALIZADO`

---
