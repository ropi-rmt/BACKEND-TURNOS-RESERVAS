
# Sistema Backend de Turnos y Reservas

Proyecto integrador del curso de Programación Backend I.

## Descripción

Sistema backend orientado a la administración de servicios y reservas mediante una arquitectura modular en Node.js.

En esta primera etapa, el proyecto implementa una clase ServiceManager que permite crear, consultar, actualizar y eliminar servicios (CRUD), incorporando validaciones de datos y generación automática de identificadores.

Actualmente, los servicios se almacenan en memoria durante la ejecución del programa.

## Tecnologías actuales

- JavaScript
- Node.js 26.15.0
- ECMAScript Modules (ESM)
- dotenv

## Requisitos

- Node.js 26.15.0 (versión utilizada en el desarrollo)
- npm

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/ropi-rmt/BACKEND-TURNOS-RESERVAS.git
```

Ingresar a la carpeta del proyecto:

```bash
cd BACKEND-TURNOS-RESERVAS
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia el archivo `.env.example`.

Configurar las siguientes variables:

```env
PORT=8080
NODE_ENV=development
```

| Variable | Descripción |
| --- | --- |
| PORT | Puerto configurado para la aplicación. Debe ser un número entero entre 1 y 65535. |
| NODE_ENV | Entorno de ejecución de la aplicación. Los valores permitidos son development, production y test. |

Las variables de entorno son cargadas y validadas mediante el módulo `src/config/env.config.js`.

Si alguna variable obligatoria no está definida o contiene un valor inválido, la aplicación interrumpe su ejecución y muestra un mensaje de error descriptivo.

El archivo `.env` es de uso local y no debe subirse al repositorio. El archivo `.env.example` funciona como plantilla de configuración.

## Ejecución

Para iniciar la aplicación:

```bash
npm start
```

## Modo desarrollo

Para ejecutar la aplicación en modo desarrollo:

```bash
npm run dev
```

Este comando permite reiniciar automáticamente la ejecución cuando se detectan cambios en los archivos observados.

## Estructura del recurso services

Cada servicio administrado por ServiceManager contiene las siguientes propiedades:

| Propiedad | Tipo de dato | Descripción |
| --- | --- | --- |
| id | Number | Identificador único generado automáticamente. |
| name | String | Nombre del servicio. |
| description | String | Descripción del servicio. |
| duration | Number | Duración del servicio en minutos. |
| price | Number | Precio del servicio. |
| category | String | Categoría a la que pertenece el servicio. |
| available | Boolean | Indica si el servicio se encuentra disponible. |

Ejemplo de un servicio:

```javascript
{
  id: 1,
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 30,
  price: 2000,
  category: "Estética",
  available: true
}
```

## Validaciones

La clase ServiceManager incorpora un método auxiliar `validateService()` que centraliza las validaciones de los datos.

Las reglas de validación son las siguientes:

- Todos los campos del servicio son obligatorios, excepto el ID, que se genera automáticamente.
- El nombre, la descripción y la categoría deben ser textos no vacíos.
- La duración debe ser un número finito mayor que cero.
- El precio debe ser un número finito mayor o igual que cero.
- La disponibilidad debe ser un valor booleano (true o false).
- El ID no puede modificarse durante una actualización.

Si los datos del servicio no cumplen con las condiciones de validación, se genera un error descriptivo.

## Uso de ServiceManager

La clase ServiceManager permite realizar las operaciones CRUD (Create, Read, Update y Delete) sobre los servicios.

Los siguientes ejemplos utilizan los mismos servicios y operaciones implementados en el archivo `src/test.js`.

Para utilizar la clase desde un archivo JavaScript ubicado en la raíz del proyecto:

```javascript
import { ServiceManager } from "./src/managers/ServiceManager.js";

const manager = new ServiceManager();
```

Los ejemplos deben ejecutarse consecutivamente sobre la misma instancia de ServiceManager.

### 1. Agregar servicios — addService()

Agrega un nuevo servicio, valida sus datos y genera automáticamente su identificador.

Se crean dos servicios: Manicura y Masaje.

```javascript
const servicio1 = manager.addService({
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 30,
  price: 2000,
  category: "Estética",
  available: true
});

const servicio2 = manager.addService({
  name: "Masaje",
  description: "Masaje relajante",
  duration: 60,
  price: 5000,
  category: "Bienestar",
  available: true
});

console.log(servicio1);
console.log(servicio2);
```

Resultado del primer servicio:

```javascript
{
  id: 1,
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 30,
  price: 2000,
  category: "Estética",
  available: true
}
```

Resultado del segundo servicio:

```javascript
{
  id: 2,
  name: "Masaje",
  description: "Masaje relajante",
  duration: 60,
  price: 5000,
  category: "Bienestar",
  available: true
}
```

El método retorna el objeto correspondiente al servicio creado.

Cada servicio recibe un identificador generado automáticamente, sin necesidad de proporcionarlo como parámetro.

### 2. Obtener todos los servicios — getServices()

Devuelve todos los servicios almacenados.

```javascript
const servicios = manager.getServices();

console.log(servicios);
```

Resultado:

```javascript
[
  {
    id: 1,
    name: "Manicura",
    description: "Manicura tradicional",
    duration: 30,
    price: 2000,
    category: "Estética",
    available: true
  },
  {
    id: 2,
    name: "Masaje",
    description: "Masaje relajante",
    duration: 60,
    price: 5000,
    category: "Bienestar",
    available: true
  }
]
```

Retorna un array con todos los servicios. Si no existen servicios almacenados, retorna un array vacío.

### 3. Obtener un servicio por ID — getServiceById()

Busca un servicio mediante su identificador.

En este ejemplo, se consulta el servicio Manicura, cuyo ID es 1.

```javascript
const servicio = manager.getServiceById(1);

console.log(servicio);
```

Resultado:

```javascript
{
  id: 1,
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 30,
  price: 2000,
  category: "Estética",
  available: true
}
```

Retorna el servicio encontrado o `null` si no existe.

### 4. Actualizar un servicio — updateService()

Permite modificar uno o varios campos de un servicio existente, conservando su identificador original.

En este ejemplo, se modifica el precio y la duración del servicio Manicura.

```javascript
const actualizado = manager.updateService(1, {
  price: 2500,
  duration: 45
});

console.log(actualizado);
```

Resultado:

```javascript
{
  id: 1,
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 45,
  price: 2500,
  category: "Estética",
  available: true
}
```

Retorna el servicio actualizado o `null` si no existe.

Los datos modificados son validados antes de realizar la actualización.

El servicio conserva su identificador original y las propiedades que no fueron modificadas.

### 5. Eliminar un servicio — deleteService()

Elimina un servicio mediante su identificador.

En este ejemplo, se elimina el servicio Masaje, cuyo ID es 2.

```javascript
const eliminado = manager.deleteService(2);

console.log(eliminado);
```

Resultado:

```javascript
{
  id: 2,
  name: "Masaje",
  description: "Masaje relajante",
  duration: 60,
  price: 5000,
  category: "Bienestar",
  available: true
}
```

Retorna el servicio eliminado o `null` si no existe.

Si posteriormente se intenta consultar el servicio eliminado:

```javascript
console.log(manager.getServiceById(2));
```

Resultado:

```javascript
null
```

### 6. Estado final de los servicios

Después de realizar las operaciones anteriores, se consultan nuevamente todos los servicios almacenados.

```javascript
console.log(manager.getServices());
```

Resultado:

```javascript
[
  {
    id: 1,
    name: "Manicura",
    description: "Manicura tradicional",
    duration: 45,
    price: 2500,
    category: "Estética",
    available: true
  }
]
```

El array contiene únicamente el servicio Manicura con sus datos actualizados, ya que el servicio Masaje fue eliminado.

## Pruebas de funcionamiento

El proyecto incluye un archivo `src/test.js` que permite comprobar el funcionamiento de los métodos de ServiceManager.

Para ejecutar las pruebas:

```bash
node src/test.js
```

Las pruebas permiten verificar:

- Creación de servicios.
- Generación automática de identificadores.
- Consulta de todos los servicios.
- Búsqueda de servicios por ID.
- Actualización de servicios.
- Conservación del ID original.
- Eliminación de servicios.
- Búsqueda de servicios inexistentes.
- Consulta del estado final de los servicios.

Los servicios utilizados durante las pruebas son Manicura y Masaje, cuyos datos y operaciones se encuentran documentados en los ejemplos anteriores.

## Seguridad y configuración

El proyecto utiliza un archivo `.gitignore` para evitar que se incluyan en el repositorio archivos y carpetas de uso local, tales como:

- node_modules/
- .env

La configuración del entorno se encuentra separada de la lógica de administración de servicios.

## Estado del proyecto

Primera preentrega del curso de Programación Backend I.

Funcionalidades implementadas:

- Configuración inicial del proyecto Node.js.
- Configuración de ECMAScript Modules.
- Gestión y validación de variables de entorno.
- Administración de servicios mediante una clase ServiceManager.
- Operaciones CRUD completas en memoria.
- Generación automática de identificadores.
- Validación de datos.
- Pruebas de funcionamiento.

El proyecto continuará ampliándose durante las próximas etapas del curso.
