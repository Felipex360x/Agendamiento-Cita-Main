# Proyecto de Capstone - Agendamiento de Citas

Proyecto de Capstone para el agendamiento de citas (**Nicolet Estudio**).

## Dependencias

### Requisitos del sistema

- **Git**
- **Java 17** o superior (el repositorio incluye Maven Wrapper: `./mvnw` / `mvnw.cmd`)
- **Node.js** (`^22.22.2`, `^24.15.0` o `>=26.0.0`, ver `frontend/.nvmrc`) y **npm**
- **Docker** y **Docker Compose** (para levantar la base de datos MySQL 8.0)

### Dependencias del proyecto

- **Backend (`pom.xml`):**
  - Spring Boot `3.2.5` (`spring-boot-starter-web`, `data-jpa`, `security`, `validation`, `mail`, `actuator`, `devtools`)
  - MySQL Connector/J (`mysql-connector-j`)
  - JJWT `0.12.5` (`jjwt-api`, `jjwt-impl`, `jjwt-jackson`)
  - Springdoc OpenAPI `2.5.0` (`springdoc-openapi-starter-webmvc-ui`)
  - Pruebas: `spring-boot-starter-test`, `spring-security-test`, `h2`
- **Frontend (`frontend/package.json`):**
  - React `18.3` (`react`, `react-dom`)
  - Vite `6.4` y `@vitejs/plugin-react`
  - Pruebas y linter: Vitest `4`, Testing Library, `jsdom`, ESLint `9`
- **Base de datos (`docker-compose.yml`):**
  - MySQL `8.0` (y phpMyAdmin `5.2` opcional con `--profile herramientas`)

## Cómo iniciar el proyecto

Si necesitas personalizar las variables de entorno locales, copia `.env.example` como `.env`.

### Opción 1: Inicio rápido en Linux

Desde la raíz del proyecto, ejecuta:

```bash
chmod +x iniciar.sh
./iniciar.sh
```

El script levanta MySQL en Docker, el servidor Spring Boot y el frontend React automáticamente.

### Opción 2: Inicio manual por componentes

Ejecuta cada componente en una terminal distinta desde la raíz del proyecto:

#### 1. Base de datos (MySQL)

```bash
docker compose up -d mysql_usuario
```

#### 2. Backend (Spring Boot)

En **Linux / macOS (Bash)**:

```bash
export JWT_SECRET="$(openssl rand -base64 48)"
export DB_HOST="127.0.0.1"
export DB_USERNAME="desarrollador"
export DB_PASSWORD="password_seguro_123"
./mvnw spring-boot:run
```

En **Windows (PowerShell)**:

```powershell
$bytes = New-Object byte[] 48
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$env:DB_HOST = "127.0.0.1"
$env:DB_USERNAME = "desarrollador"
$env:DB_PASSWORD = "password_seguro_123"
.\mvnw.cmd spring-boot:run
```

#### 3. Frontend (React + Vite)

```bash
cd frontend
npm ci
npm run dev
```

### URLs locales

- **Aplicación web:** `http://localhost:5173`
- **API Backend:** `http://localhost:8080/api/v2/nicolet`
