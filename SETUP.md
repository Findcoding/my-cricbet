# Setup Guide - Cricket Betting App

## Prerequisites Installation

### 1. Install Node.js (Required for Frontend)

**Windows:**
1. Download Node.js LTS from: https://nodejs.org/
2. Run the installer (recommended: v20.x LTS)
3. Follow the installation wizard (keep default settings)
4. Restart your terminal/PowerShell after installation

**Verify Installation:**
```bash
node --version
npm --version
```

### 2. Install Go (Already Installed ✓)

You already have Go installed. Verify with:
```bash
go version
```

### 3. Install Nginx (For Deployment)

**Windows:**
1. Download from: https://nginx.org/en/download.html
2. Extract to `C:\nginx` (or your preferred location)
3. No installation needed - just extract and run

**Linux:**
```bash
sudo apt update
sudo apt install nginx
```

---

## Development Setup

### Step 1: Install Frontend Dependencies

After installing Node.js, run:

```bash
cd E:\Game\cricket-betting\frontend
npm install
```

This will install all required packages (React, Vite, TailwindCSS, etc.)

### Step 2: Install Backend Dependencies

```bash
cd E:\Game\cricket-betting\backend
go mod download
```

---

## Running the Application

### Development Mode (Recommended for Testing)

**Terminal 1 - Start Backend:**
```bash
cd E:\Game\cricket-betting\backend
go run main.go
```
Backend will run on: http://localhost:8080

**Terminal 2 - Start Frontend:**
```bash
cd E:\Game\cricket-betting\frontend
npm run dev
```
Frontend will run on: http://localhost:5173

### Production Mode (Using Nginx)

**Step 1: Build Frontend**
```bash
cd E:\Game\cricket-betting\frontend
npm run build
```
This creates the `dist` folder with optimized production files.

**Step 2: Build Backend**
```bash
cd E:\Game\cricket-betting\backend
go build -o cricket-betting-server.exe
```

**Step 3: Start Backend**
```bash
cd E:\Game\cricket-betting\backend
.\cricket-betting-server.exe
```

**Step 4: Configure and Start Nginx**
```bash
# Copy nginx.conf to your nginx installation
copy E:\Game\cricket-betting\nginx.conf C:\nginx\conf\nginx.conf

# Start nginx
cd C:\nginx
start nginx
```

Access the app at: http://localhost

---

## Quick Commands Reference

### Frontend Commands
```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend Commands
```bash
go mod download      # Download dependencies
go run main.go       # Run in development
go build            # Build executable
```

### Nginx Commands (Windows)
```bash
nginx               # Start nginx
nginx -s stop       # Stop nginx
nginx -s reload     # Reload configuration
nginx -t            # Test configuration
```

---

## Troubleshooting

### Issue: "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/ and restart your terminal

### Issue: "go is not recognized"
**Solution:** Install Go from https://golang.org/dl/ and add to PATH

### Issue: Port 8080 already in use
**Solution:** 
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Issue: Port 5173 already in use
**Solution:** Change port in `vite.config.js` or kill the process

### Issue: Cannot access http://localhost after nginx setup
**Solution:**
1. Check if nginx is running: `tasklist | findstr nginx`
2. Check nginx error logs: `C:\nginx\logs\error.log`
3. Verify backend is running on port 8080
4. Check if `dist` folder exists in frontend directory

---

## Project Structure

```
cricket-betting/
├── backend/
│   ├── main.go              # Backend entry point
│   ├── handlers/            # API handlers
│   ├── models/              # Database models
│   ├── middleware/          # Auth middleware
│   └── cricket_betting.db   # SQLite database
├── frontend/
│   ├── src/                 # React source code
│   ├── public/              # Static assets
│   ├── dist/                # Production build (created after npm run build)
│   └── package.json         # Dependencies
├── nginx.conf               # Nginx configuration
├── DEPLOYMENT.md            # Deployment guide
└── SETUP.md                 # This file
```

---

## Next Steps

1. ✅ Install Node.js (if not already installed)
2. ✅ Run `npm install` in frontend directory
3. ✅ Run `npm run dev` to start development server
4. ✅ Run `go run main.go` in backend directory
5. ✅ Test the application at http://localhost:5173
6. ✅ When ready for production, run `npm run build` and set up nginx

---

## Environment Variables

Create a `.env` file in the backend directory:

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
DATABASE_PATH=./cricket_betting.db
PORT=8080
```

---

## Database

The SQLite database is automatically created when you first run the backend.

**Location:** `backend/cricket_betting.db`

**Tables:**
- users (id, username, email, password, balance, etc.)

**Default Test User:**
- Username: `testuser`
- Password: `password123`

---

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review `DEPLOYMENT.md` for deployment-specific issues
3. Check backend logs in the terminal
4. Check nginx logs in `C:\nginx\logs\`

---

**Happy Coding! 🏏**
