# Ejercicio Práctico : Relaciones N–N con Sequelize

En esta actividad hice una aplicación web con **Node.js**, **Express**, **PostgreSQL** y **Sequelize** para trabajar la relación muchos a muchos entre **Películas** y **Actores**.

La idea principal fue modelar la relación N-N usando una tabla intermedia llamada `peliculas_actores`, crear rutas para registrar y consultar datos, y además hacer una asignación usando una transacción.

También se creó un frontend simple para listar películas y actores, crear nuevos registros y asignar actores a películas desde el navegador.



## Paso 1: crear base de datos

Primero creé la base de datos `modulo_07_07` en PostgreSQL para trabajar este ejercicio por separado.

![Base de datos creada](img/01.base-de-datos-creada.png)



## Paso 2: configurar Sequelize y crear tablas

Después configuré la conexión con PostgreSQL usando Sequelize en `database.js`.

Luego en `index.js`, definí los modelos:

- `Pelicula`
- `Actor`
- `PeliculasActores`

También configuré la relación muchos a muchos entre películas y actores usando `belongsToMany`.

Al ejecutar el proyecto, Sequelize creó automáticamente las tablas necesarias.

![Tablas creadas](img/02.tablas-creadas.png)



## Paso 3: crear actores

Después probé la ruta:

`POST /actores`

Esta ruta permite registrar actores en la base de datos usando Sequelize con el método `create()`.

En la siguiente imagen se ve una prueba correcta desde Thunder Client.

![POST actor](img/03.1.post-actor.png)

![POST actor](img/03.2.post-actor.png)



## Paso 4: crear películas

Luego probé la ruta:

`POST /peliculas`

Esta ruta permite registrar películas en la base de datos. También quedó preparada para recibir actores opcionalmente por id.

Aquí se ve la comprobación de creación correcta de una película en Thunder.

![POST película](img/04.1.post-pelicula.png)

![POST película](img/04.2.post-pelicula.png)



## Paso 5: asignar actor a película con transacción

La parte principal del trabajo fue la ruta:

`POST /asignar-actor`

Esta ruta permite crear el vínculo entre una película y un actor usando una transacción de Sequelize, para asegurar que la operación se confirme correctamente o se deshaga si ocurre un error.

Se puede ver la asignación exitosa de un actor a una película en Thunder.

![Asignar actor con transacción](img/05.1.asignar-actor-transaccion.png)

![Asignar actor con transacción](img/05.2.asignar-actor-transaccion.png)



## Paso 6: listar películas con sus actores

Después probé la ruta:

`GET /peliculas`

Esta ruta devuelve todas las películas junto con los actores relacionados.

Con esto pude comprobar que la relación muchos a muchos estaba funcionando bien.

![GET películas con actores](img/06.get-peliculas-con-actores.png)



## Paso 7: listar actores con sus películas

Luego probé la ruta:

`GET /actores`

Esta ruta devuelve todos los actores junto con las películas en las que participan.

Así también pude verificar la relación desde el otro lado.

![GET actores con películas](img/07.get-actores-con-peliculas.png)



## Paso 8: crear frontend base

Después hice un frontend básico en `public/index.html`, donde dejé las secciones principales para trabajar con películas, actores y asignaciones.

La comunicación con el backend se hizo usando `fetch()`.

![Frontend base](img/08.1.frontend-navegador.png)



## Paso 9: mostrar películas en el frontend

Luego probé la sección del frontend para mostrar las películas registradas junto con sus actores asociados y viceversa, los actores con sus películas asociadas.

![Frontend listar películas](img/08.2.frontend-listar-peliculas.png)



## Paso 10: usar formularios del frontend

Finalmente agregué formularios para:

- crear película
- crear actor
- asignar actor a película

Todos estos formularios se conectan con el backend usando `fetch()` y muestran la respuesta en pantalla.

### Crear película

![Crear película](img/08.3.crear-pelicula.png)

### Crear actor

![Crear actor](img/08.4.crear-actor.png)

### Asignar actor a película

![Asignar actor a película](img/08.5.asignar-actor.png)



## Archivos

- `index.js`: levanta el servidor, define los modelos, las relaciones N-N y contiene las rutas del backend.
- `database.js`: contiene la conexión a PostgreSQL usando Sequelize.
- `package.json`: contiene la configuración del proyecto y sus dependencias.
- `public/index.html`: estructura principal del frontend.
- `public/style.css`: estilos del frontend.
- `public/script.js`: lógica del frontend para listar, crear y asignar datos usando `fetch()`.
- `img/`: carpeta con las capturas de evidencia.



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-07-07