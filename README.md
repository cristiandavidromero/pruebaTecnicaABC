# Prueba Técnica – Empresa ABC

##  Descripción

Sistema web full stack desarrollado como solución para la prueba técnica.

Permite:

* Autenticación de usuarios (simulado Front)
* Visualización de dashboard
* Consumo de APIs externas
* Gestión de usuarios (solo ADMIN)
* Gestión de pagos y pedidos (solo ADMIN)

El sistema está construido con arquitectura desacoplada basada en microservicios y contenedores.

---

## Stack Tecnológico

### Frontend

* Angular 21
* TypeScript
* Responsive Design
* Dark Mode
* CSS 

---

### Backend

* .NET 8 Web API
* Arquitectura en capas
* DTO Pattern
* Repository Pattern
* MongoDB

---

### Base de Datos

* MongoDB (NoSQL)

---

### Infraestructura

* Docker
* Docker Compose
* Nginx (para servir frontend)

---

## Arquitectura

El backend sigue principios de arquitectura limpia y separación de responsabilidades.

### Capas

#### Controllers

Responsables de exponer endpoints HTTP.

#### Services / Application

Contiene la lógica de negocio.

#### Repository

Acceso a datos desacoplado usando interfaces.

#### Data / Context

Configuración de MongoDB y conexión a base de datos.

---

## 📦 Patrones Implementados

DTO Pattern → Evita exponer modelos internos
Repository Pattern → Abstracción del acceso a datos
Dependency Injection → Registro en Program.cs
Configuración por Environment
Manejo global de errores

---

## 🧩 Arquitectura de Microservicios

El sistema está separado en:

* Usuarios Service
* Pagos Service
* Pedidos Service

Cada uno corre en contenedor independiente orquestado con Docker Compose.

---

## Autenticación

El sistema tiene login básico.

### Usuario Administrador

Para ingresar como administrador en el frontend Angular:

Usuario: admin
Password: admin123 (se puede cualquier password)

Solo el usuario **admin** puede ver:

* Gestión de Usuarios
* Gestión de Pagos

---

## Ejecución del Proyecto

### Clonar repositorio

git clone URL_DEL_REPO
cd proyecto

---

### Ejecutar con Docker

docker-compose up --build

---

## URLs del Sistema

Frontend → http://localhost:4200
Usuarios API → http://localhost:5001
Pedidos API → http://localhost:5002
Pagos API → http://localhost:5003

---

## Health Checks

Cada microservicio expone endpoint:

/health

/status

Ejemplo:

http://localhost:5001/health

http://localhost:5001/status


---

## Responsive Design

El frontend está optimizado para:

* Desktop
* Tablet
* Mobile

Incluye:

* Sidebar responsive
* Navbar adaptable
* Dark Mode

---

## Dockerización

Incluye:

Dockerfile para Backend
Dockerfile para Frontend
Docker Compose Orquestador
Contenedor MongoDB

---

## Estructura del Proyecto

project-root
│
├ frontend/
│ ├ src/
│ ├ Dockerfile
│
├ backend/
│ ├ Usuarios/
│ ├ Pagos/
│ ├ Pedidos/
│ ├ docker-compose.yml
│
└ README.md

---

## Variables de Configuración

Se manejan mediante:

* appsettings.json
* appsettings.Development.json
* Variables Docker

---

## Buenas Prácticas Implementadas

Clean Code
Arquitectura desacoplada
Separación Front / Back
DTOs
Validaciones
Logging básico
Manejo de errores

---

## Posibles Mejoras Futuras

* JWT Authentication
* Refresh Tokens
* Tests unitarios
* CI/CD
* Kubernetes deployment

---

## Autor

Cristian David Romero Jimenez

Prueba desarrollada como evaluación técnica Full Stack.

---

