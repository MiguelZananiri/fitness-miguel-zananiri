# Fitness

## Descripcion

Aplicacion web creada en react para ver entrenamientos.

Permitiendo al usuario ver los entrenamientos disponibles y ver sus detalles

## Tecnologias utilizadas

- HTML5: Cuerpo de la pagina.
- CSS: Diseño y estilo.
- JavaScript: Logica y funcionalidades.
- React: Desarrollo de componentes e interfaces dinamicas.
- React Router: Enrutamiento dinamico en la navegacion.
- Vite: Herramienta de desarrollo y compilacion del proyecto.
- Bootstrap: Componentes de diseño responsivo.
- MSW: Biblioteca de desarrollo para la simulacion de respuestas backend.
- GraphQL: Lenguaje de consulta y manipulacion de datos para APIs.
- Vitest: Framework para la ejecucion de pruebas unitarias
- Cypress: Para la ejecucion de pruebas E2E

## Entrenamientos

La pagina de entrenamientos permite ver los entrenamientos con su informacion.

- Titulo del entrenamiento
- Duracion
- Categoria

Ademas, se puede ver mas detalladamente el entrenamiento al seleccionar "Ver detalles"

## Detalle entrenamiento

La pagina de detalles permite ver muchas mas informacion ademas de la ya vista por la pagina anterior.

- Titulo del entrenamiento
- Duracion
- Categoria
- Nombre del ejercicio
- Repeticiones
- Calorias

## Uso de MSW y GraphQL

El proyecto utiliza MSW para interceptar las peticiones de la aplicacion y simular las respuestas de un backend.

- REST: con `GET /api/entrenamiento` devuelve el listado de entrenamientos con su informacion.
- GraphQL: la consulta `obtenerEntrenamiento` recibe el ID del entrenamiento seleccionado y devuelve el detalle del entrenamiento.

## Pruebas unitarias

Para verificar el correcto funcionamiento de los componentes se utilizo Vitest.

habiendo pruebas para:

- App
- Header
- Inicio
- Entrenamientos
- DetalleEntrenamiento

## Pruebas E2E

Para verificar el funcionamiento de la aplicacion desde la perspectiva del usuario se utilizo Cypress

habiendo pruebas para:

- Inicio
- Entrenamientos
- DetalleEntrenamiento

## Como ejecutar el proyecto

Para ejecutar el proyecto es necesario tener Node.js y npm con Vite instalados en el computador.

Descarga el codigo en ZIP o con `git clone`.

En la terminal accede al directorio del proyecto con `cd`

Instalar las dependencias con el siguiente comando:

```bash
npm install
```

Por ultimo iniciar el proyecto con el siguiente comando:

```bash
npm run dev
```

Una vez iniciado la terminal mostrara la direccion local el cual puedes acceder desde el navegador:

```text
http://localhost:5173/
```

## Como ejecutar pruebas unitarias

Para ejecutar las pruebas unitarias hay que introducir los siguientes comandos:

```bash
npm run test
```

Para verificar la cobertura de las pruebas:

```bash
npm run test:coverage
```

## Como ejecutar pruebas E2E

Para ejecutar las pruebas E2E hay que introducir el siguiente comando:

```bash
npm run test:e2e:open
```