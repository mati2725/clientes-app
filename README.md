# Clientes App – Frontend

Aplicación frontend desarrollada en **React** que permite visualizar y administrar clientes (ABM), consumiendo una **API REST** previamente desarrollada.

Este proyecto forma parte del **Challenge Técnico Intuit / Yappa**.

## Funcionalidad

La aplicación permite:

- Visualizar el listado de clientes
- Buscar clientes por nombre mediante filtrado en memoria
- Seleccionar un cliente y ver su detalle
- Crear nuevos clientes
- Editar datos básicos de un cliente
- Eliminar clientes
- Validar los datos ingresados (validaciones básicas en frontend)
- Manejar errores de comunicación con la API

## Tecnologías utilizadas

- **React** (Vite)
- **JavaScript (ES6+)**
- **Bootstrap** para estilos
- **Fetch API** para comunicación con el backend

Se priorizó un enfoque simple y claro, evitando librerías adicionales innecesarias.

## Estructura del proyecto

### Descripción general

- **Pages**: componentes de alto nivel que representan pantallas.
- **Components**: componentes reutilizables y específicos de UI.
- **Services**: capa de acceso a la API (separación de responsabilidades).
- **App / main**: configuración y bootstrap de la aplicación.


## Comunicación con la API

La aplicación consume una API REST desarrollada en .NET.

Endpoints utilizados (ejemplo):

- `GET /api/clients`
- `DELETE /api/clients/{id}`
- `PUT /api/clients/{id}`
- `POST /api/clients`

La URL base de la API se define directamente en el servicio de clientes.


## Validaciones

Se realizan validaciones del lado del frontend para:

- Campos obligatorios
- Formato de email
- Formato de teléfono celular

Las validaciones se implementan de forma simple para evitar el envío de datos inválidos al backend.


## Manejo de errores

- Se controla el error de respuesta de la API
- Se muestran mensajes de error básicos al usuario
- Se evita que la aplicación se rompa ante fallos de red o errores inesperados
