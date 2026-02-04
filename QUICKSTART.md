# Quick Start Guide

## 🚀 Getting Your Cricket Betting App Running

### Step 1: Install Node.js (if not installed)

Download and install Node.js from: https://nodejs.org/
- Choose the LTS (Long Term Support) version
- This will also install npm (Node Package Manager)

### Step 2: Install Go (if not installed)

Download and install Go from: https://go.dev/dl/
- Choose the Windows installer
- Follow the installation wizard

### Step 3: Install Frontend Dependencies

Open PowerShell or Command Prompt and run:

```powershell
cd E:\Game\cricket-betting\frontend
npm install
```

This will install all React dependencies (may take a few minutes).

### Step 4: Install Backend Dependencies

In a new terminal window:

```powershell
cd E:\Game\cricket-betting\backend
go mod download
```

This will download all Go packages.

### Step 5: Start the Backend Server

```powershell
cd E:\Game\cricket-betting\backend
go run main.go
```

You should see: `🏏 Cricket Betting API Server starting on :8080`

**Keep this terminal window open!**

### Step 6: Start the Frontend (in a new terminal)

```powershell
cd E:\Game\cricket-betting\frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 7: Open in Browser

Open your browser and go to: **http://localhost:5173**

You should see the beautiful login page! 🎉

---

## 🎮 Testing the App

### Register a New Account

1. Click "Sign Up Now" at the bottom
2. Fill in your details:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
   - Full Name: `Test User`
3. Click "Sign In" (registration endpoint)

### Login

1. Enter your username: `testuser`
2. Enter your password: `password123`
3. Click "Sign In"
4. You'll be redirected to the dashboard!

---

## 🐛 Troubleshooting

### "npx is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/

### "go: command not found"
- Go is not installed or not in PATH
- Install Go from https://go.dev/dl/

### Port 5173 already in use
- Another app is using this port
- Stop the other app or change the port in `vite.config.js`

### Port 8080 already in use
- Another app is using this port
- Stop the other app or change the port in `main.go`

### CORS errors in browser
- Make sure backend is running on port 8080
- Check that frontend is on port 5173
- CORS is configured for these exact ports

---

## 📝 Next Steps

Once you have the app running:

1. **Test the login page** - Try all the interactive elements
2. **Check the API** - Visit http://localhost:8080/health
3. **Explore the code** - See how React and Go work together
4. **Plan next features** - Dashboard, live matches, betting!

---

## 💡 Pro Tips

- Use **Ctrl+C** in terminal to stop servers
- Frontend has **Hot Module Replacement** - changes appear instantly!
- Backend needs restart after code changes
- Check browser console (F12) for any errors
- Use Postman or curl to test API endpoints directly

---

## 🎨 Customization Ideas

- Change colors in `tailwind.config.js`
- Modify animations in `index.css`
- Add your own logo
- Customize the gradient backgrounds
- Add more social login options

---

Enjoy building your cricket betting platform! 🏏💰
