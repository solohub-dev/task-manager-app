# Task Management System

A full-stack task management application built with **Laravel** (Backend) and **React** (Frontend). The project is containerized using Docker for seamless development and deployment.

## 🚀 Features

- **Authentication**: Secure JWT-based login and registration
- **Project Management**: Create and view projects with descriptions
- **Task Management**: Create tasks within projects, add descriptions, and assign users
- **Search & Filter**: Real-time task search and project-based filtering
- **Tech Stack**: Laravel 11, React 18, MySQL, Docker (Laravel Sail)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** & **Docker Desktop**
- **Node.js** (v18+ recommended for frontend development)
- **Git**

---

## 🛠 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd task-manager-app
```

### 2. Backend Setup (Docker)

Navigate to the backend directory and set up the Laravel application:
```bash
cd backend

# Copy environment file
cp .env.example .env

# Start Docker containers
./vendor/bin/sail up -d

# Install PHP dependencies
./vendor/bin/sail composer install

# Generate application key and JWT secret
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan jwt:secret

# Run migrations and seed the database
./vendor/bin/sail artisan migrate --seed
```

### 3. Frontend Setup

Navigate to the frontend directory and set up the React application:
```bash
cd ../frontend

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

---

## 🌐 Usage

Once both servers are running:

- **Frontend URL**: [http://localhost:5173](http://localhost:5173)
- **Backend API URL**: [http://localhost/api](http://localhost/api)

### Test Credentials

Use the following credentials to test the application:

- **Email**: `test@example.com`
- **Password**: `password123`

---

## 📡 API Endpoints

| Method   | Endpoint              | Description                          | Auth Required |
|----------|-----------------------|--------------------------------------|---------------|
| `POST`   | `/api/register`       | Register a new user                  | ❌             |
| `POST`   | `/api/login`          | Login and receive JWT token          | ❌             |
| `GET`    | `/api/users`          | Get all users                        | ✅             |
| `GET`    | `/api/projects`       | Get all projects                     | ✅             |
| `POST`   | `/api/projects`       | Create a new project                 | ✅             |
| `PUT`    | `/api/projects/{id}`  | Update a project                     | ✅             |
| `DELETE` | `/api/projects/{id}`  | Delete a project                     | ✅             |
| `GET`    | `/api/tasks`          | Get all tasks (supports `?search=`)  | ✅             |
| `POST`   | `/api/tasks`          | Create a new task                    | ✅             |
| `PUT`    | `/api/tasks/{id}`     | Update a task                        | ✅             |
| `DELETE` | `/api/tasks/{id}`     | Delete a task                        | ✅             |

> **Note**: All protected routes require a `Bearer` token in the `Authorization` header.

---

## 🏗 Code Standards

### Backend (Laravel)
- Follows **PSR-12** coding standards
- Verify code style:
```bash
  ./vendor/bin/sail bin phpcs --standard=PSR12 app/Http/Controllers
```

### Frontend (React)
- Clean React components with **Hooks**
- API calls handled via **Axios**
- Modern JavaScript (ES6+)

---

## 🐳 Docker Commands

Useful Docker commands for managing the application:
```bash
# Start containers
./vendor/bin/sail up -d

# Stop containers
./vendor/bin/sail down

# View logs
./vendor/bin/sail logs

# Run Artisan commands
./vendor/bin/sail artisan <command>

# Access MySQL
./vendor/bin/sail mysql

# Run tests
./vendor/bin/sail test
```

---

## 📁 Project Structure
```
task-manager-app/
├── backend/              # Laravel application
│   ├── app/
│   ├── database/
│   ├── routes/
│   └── docker-compose.yml
├── frontend/             # React application
│   ├── src/
│   ├── public/
│   └── package.json
└── README.md
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Laravel](https://laravel.com/) - The PHP Framework for Web Artisans
- [React](https://react.dev/) - A JavaScript library for building user interfaces
- [Laravel Sail](https://laravel.com/docs/sail) - Light-weight command-line interface for interacting with Laravel's default Docker development environment
- [JWT Auth](https://github.com/tymondesigns/jwt-auth) - JSON Web Token Authentication for Laravel

---

## 📞 Support

For issues and questions:
- Open an [issue](https://github.com/yourusername/task-manager-app/issues)
- Email: support@example.com

---

**Built with ❤️ using Laravel & React**