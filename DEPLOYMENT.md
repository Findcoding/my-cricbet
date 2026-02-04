# Deployment Guide - Cricket Betting App

## Prerequisites

- Nginx installed on your server
- Node.js and npm installed
- Go installed
- Git (optional, for version control)

## Step 1: Build the Frontend

```bash
cd E:\Game\cricket-betting\frontend
npm install
npm run build
```

This creates an optimized production build in the `dist` folder.

## Step 2: Build the Backend

```bash
cd E:\Game\cricket-betting\backend
go build -o cricket-betting-server.exe
```

This creates an executable file for the Go backend.

## Step 3: Configure Nginx

### Windows

1. **Install Nginx** (if not already installed):
   - Download from: https://nginx.org/en/download.html
   - Extract to `C:\nginx` or your preferred location

2. **Copy the configuration**:
   ```bash
   copy E:\Game\cricket-betting\nginx.conf C:\nginx\conf\nginx.conf
   ```

3. **Update paths in nginx.conf** (if needed):
   - Change `root E:/Game/cricket-betting/frontend/dist;` to your actual path
   - Change `server_name` to your domain (or keep `localhost` for local testing)

### Linux/Ubuntu

1. **Install Nginx**:
   ```bash
   sudo apt update
   sudo apt install nginx
   ```

2. **Copy the configuration**:
   ```bash
   sudo cp /path/to/cricket-betting/nginx.conf /etc/nginx/sites-available/cricket-betting
   sudo ln -s /etc/nginx/sites-available/cricket-betting /etc/nginx/sites-enabled/
   ```

3. **Update paths in the config**:
   ```bash
   sudo nano /etc/nginx/sites-available/cricket-betting
   ```
   - Update the `root` path to your frontend build directory
   - Update `server_name` to your domain

4. **Test and reload**:
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

## Step 4: Start the Backend Server

### Windows

```bash
cd E:\Game\cricket-betting\backend
.\cricket-betting-server.exe
```

Or run as a background service using NSSM (Non-Sucking Service Manager):
```bash
nssm install CricketBettingBackend "E:\Game\cricket-betting\backend\cricket-betting-server.exe"
nssm start CricketBettingBackend
```

### Linux

Create a systemd service:

```bash
sudo nano /etc/systemd/system/cricket-betting-backend.service
```

Add the following content:
```ini
[Unit]
Description=Cricket Betting Backend Server
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/cricket-betting/backend
ExecStart=/path/to/cricket-betting/backend/cricket-betting-server
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Start the service:
```bash
sudo systemctl daemon-reload
sudo systemctl start cricket-betting-backend
sudo systemctl enable cricket-betting-backend
```

## Step 5: Start Nginx

### Windows

```bash
cd C:\nginx
start nginx
```

To stop:
```bash
nginx -s stop
```

To reload:
```bash
nginx -s reload
```

### Linux

```bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

## Step 6: Access Your Application

Open your browser and navigate to:
- **Local**: http://localhost
- **Production**: http://your-domain.com

## Environment Variables

For production, set these environment variables:

```bash
# Backend
export JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
export DATABASE_PATH="./cricket_betting.db"
export PORT="8080"

# Frontend (during build)
export VITE_API_URL="http://your-domain.com/api"
```

## SSL/HTTPS Setup (Production)

1. **Get SSL Certificate** (using Let's Encrypt):
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

2. **Uncomment HTTPS section** in `nginx.conf`

3. **Update certificate paths** in the config

4. **Reload Nginx**:
   ```bash
   sudo systemctl reload nginx
   ```

## Monitoring and Logs

### Nginx Logs
- **Windows**: `C:\nginx\logs\`
- **Linux**: `/var/log/nginx/`

### Backend Logs
Check the console output or redirect to a log file:
```bash
./cricket-betting-server >> backend.log 2>&1
```

## Troubleshooting

### Issue: 502 Bad Gateway
- Check if the backend server is running on port 8080
- Verify the upstream configuration in nginx.conf

### Issue: 404 Not Found for routes
- Ensure `try_files $uri $uri/ /index.html;` is in the nginx config
- This enables client-side routing for React

### Issue: API calls failing
- Check CORS settings in the Go backend
- Verify the proxy_pass URL in nginx.conf

### Issue: Static files not loading
- Ensure the frontend build was successful
- Check the `root` path in nginx.conf points to the `dist` folder

## Performance Optimization

1. **Enable Gzip** (already configured in nginx.conf)
2. **Set up caching** for static assets (already configured)
3. **Use a CDN** for static assets in production
4. **Enable HTTP/2** (uncomment in HTTPS section)
5. **Optimize images** in the frontend

## Security Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Enable HTTPS in production
- [ ] Set up firewall rules (allow only 80, 443)
- [ ] Keep Nginx and Go updated
- [ ] Implement rate limiting in nginx
- [ ] Use environment variables for sensitive data
- [ ] Regular database backups

## Backup Strategy

```bash
# Backup database
cp backend/cricket_betting.db backups/cricket_betting_$(date +%Y%m%d).db

# Backup configuration
tar -czf config_backup_$(date +%Y%m%d).tar.gz nginx.conf backend/.env
```

## Updates and Maintenance

To deploy updates:

1. Pull latest code (if using Git)
2. Rebuild frontend: `npm run build`
3. Rebuild backend: `go build`
4. Restart services
5. Test thoroughly

---

**Need Help?** Check the logs first, then refer to:
- Nginx docs: https://nginx.org/en/docs/
- Go docs: https://golang.org/doc/
- React/Vite docs: https://vitejs.dev/
