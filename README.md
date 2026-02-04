# Cricket Betting Game

A modern mobile-first cricket betting web application built with React frontend and Go backend.

## 🏏 Features

- **Modern Login Page** - Beautiful glassmorphism design with animations
- **JWT Authentication** - Secure user authentication
- **Mobile-First Design** - Optimized for mobile devices
- **Real-time Updates** - Live cricket match updates (coming soon)
- **Secure Betting** - Safe and secure betting platform

## 🚀 Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- React Router
- Framer Motion
- Axios

### Backend
- Go 1.21
- Gin Framework
- GORM
- SQLite
- JWT Authentication
- bcrypt

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Go 1.21+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

### Backend Setup

```bash
cd backend
go mod download
go run main.go
```

The backend API will run on `http://localhost:8080`

## 🔐 API Endpoints

### Public Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /health` - Health check

### Protected Endpoints (Requires JWT Token)

- `GET /api/profile` - Get user profile

## 📱 Usage

1. Start the backend server
2. Start the frontend development server
3. Open `http://localhost:5173` in your browser
4. Register a new account or login

### Test Credentials

After registration, you can login with your credentials. New users receive a starting balance of ₹1000.

## 🎨 Design Features

- **Glassmorphism Effects** - Modern glass-like UI elements
- **Gradient Backgrounds** - Beautiful animated gradients
- **Smooth Animations** - Framer Motion powered animations
- **Cricket Theme** - Green and gold color scheme
- **Responsive Design** - Works on all devices
- **Dark Mode** - Eye-friendly dark theme

## 📂 Project Structure

```
cricket-betting/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── backend/
    ├── handlers/
    │   └── auth.go
    ├── middleware/
    │   └── auth.go
    ├── models/
    │   └── user.go
    ├── main.go
    └── go.mod
```

## 🔒 Security Notes

> **IMPORTANT**: This is a development version. Before deploying to production:
> 
> - Change the JWT secret key in `middleware/auth.go`
> - Use environment variables for sensitive data
> - Implement rate limiting
> - Add HTTPS/SSL certificates
> - Use a production database (PostgreSQL/MySQL)
> - Ensure compliance with gambling regulations in your jurisdiction

## 🎯 Upcoming Features

- [ ] Live cricket match listings
- [ ] Real-time odds updates
- [ ] Betting slip functionality
- [ ] Transaction history
- [ ] Wallet management
- [ ] User profile management
- [ ] Admin dashboard
- [ ] Payment gateway integration

## 📄 License

This project is for educational purposes only. Please ensure compliance with local gambling laws and regulations.

## ⚠️ Responsible Gaming

This platform is intended for entertainment purposes. Please gamble responsibly and within your means.

---

Built with ❤️ for cricket enthusiasts
