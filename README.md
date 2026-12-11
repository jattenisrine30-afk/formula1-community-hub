# 🏎️ F1 Community Hub

A web application dedicated to Formula 1 fans, combining race information, driver standings, authentication, and community interactions.

## 📌 About the Project

F1 Community Hub is a full-stack web application developed to provide Formula 1 enthusiasts with a platform to follow race seasons and interact with other fans.

The application uses a React frontend connected to a Spring Boot REST API. Formula 1 data is retrieved from the Jolpica API.

## ✨ Features

- **Race Calendar:** Browse Formula 1 races by season.
- **Driver Standings:** View the driver championship standings.
- **Race Results:** Explore race results by season and round.
- **Authentication:** User registration and login.
- **Community Posts:** Share and explore posts with other F1 fans.
- **REST API:** Backend endpoints for retrieving Formula 1 data.
- **Caching:** Redis integration to improve API performance.

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- Redis
- JWT Authentication

### Frontend
- React
- Vite
- JavaScript
- CSS

### DevOps & Tools
- Docker
- Docker Compose
- Git & GitHub
- GitHub Actions
- Maven
- Trivy / Security Scanning

### External API
- [Jolpica F1 API](https://api.jolpi.ca/ergast/f1/)

## 🏗️ Architecture

```text
             User
               |
               v
        React Frontend
               |
               v
        Spring Boot API
          /    |     \
         v     v      v
    PostgreSQL Redis  Jolpica API
```

## 🔌 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/f1/{season}/races` | Get season races |
| GET | `/api/f1/{season}/races/{round}/results` | Get race results |
| GET | `/api/f1/{season}/standings/drivers` | Get driver standings |

## 🚀 Build & Test

### Frontend

```bash
cd frontend
npm install
npm run build
```

### Backend

```bash
cd backend
./mvnw clean test
```

## 🔄 CI/CD

GitHub Actions is used to automate the development workflow, including:

- Build and test.
- Security scanning.
- Docker image publishing workflow.

## 🎯 Project Goals

- Develop a full-stack application using modern technologies.
- Practice REST API development and frontend integration.
- Apply DevOps practices through CI/CD automation.
- Improve application security and deployment workflows.

## 👩‍💻 Author

Developed by **Nisrine Jatte**.

---

*F1 Community Hub — Built for Formula 1 fans.* 🏁
