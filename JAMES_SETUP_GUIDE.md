# Apache James Server Setup Guide

## Prerequisites

- Java 11 or higher installed
- Windows 10/11 or Linux/macOS
- Administrator privileges (for ports below 1024)

## Step 1: Download Apache James

### Option A: Download Latest Release

1. Go to [Apache James Download Page](https://james.apache.org/download.cgi)
2. Download the latest binary distribution (e.g., `apache-james-3.8.0-app.zip`)
3. Extract to a folder like `C:\james-server`

### Option B: Use Docker (Recommended for Testing)

```bash
# Pull the official James Docker image
docker pull apache/james:latest

# Run James with WebAdmin enabled
docker run -d \
  --name james-server \
  -p 25:25 \
  -p 465:465 \
  -p 587:587 \
  -p 110:110 \
  -p 143:143 \
  -p 993:993 \
  -p 995:995 \
  -p 8000:8000 \
  apache/james:latest
```

## Step 2: Configure James Server

### For Downloaded Binary:

1. Navigate to `conf` directory
2. Edit `james-server.conf` to enable WebAdmin:

```xml
<webadmin>
  <enabled>true</enabled>
  <port>8000</port>
  <bind>0.0.0.0</bind>
</webadmin>
```

### For Docker:

WebAdmin is enabled by default on port 8000

## Step 3: Start James Server

### For Downloaded Binary:

```bash
cd C:\james-server\bin
james.bat start
```

### For Docker:

```bash
docker start james-server
```

## Step 4: Verify Installation

1. Check if James is running:

   - Binary: Check `logs/wrapper.log`
   - Docker: `docker logs james-server`

2. Test WebAdmin API:

```bash
curl http://localhost:8000/healthcheck
```

## Step 5: Initial Configuration

### Create Domain and Users:

```bash
# For binary installation
cd C:\james-server\bin
james-cli.bat adddomain example.com
james-cli.bat adduser admin@example.com password123

# For Docker
docker exec james-server james-cli adddomain example.com
docker exec james-server james-cli adduser admin@example.com password123
```

## Step 6: Generate JWT Keys (Optional but Recommended for Production)

For production deployments, enable JWT authentication for secure API access:

### Using OpenSSL (if installed):

```bash
# Generate private key
openssl ecparam -name prime256v1 -genkey -noout -out jwt.private.pem

# Generate public key
openssl ec -in jwt.private.pem -pubout -out jwt.public.pem
```

### Using Node.js (alternative):

```bash
npm run generate:jwt-keys
```

**Security Notes:**
- Keep `jwt.private.pem` secure and never commit it to version control
- The private key is used to sign JWTs on the server
- The public key is used to verify JWTs on the client
- Keys are already added to `.gitignore` to prevent accidental commits

## Step 7: Configure WebAdmin (webadmin.properties)

The `webadmin.properties` file configures the James WebAdmin interface. This repository includes a template at `config/webadmin.properties`.

**Quick Configuration (Automated):**

Use the helper script to automatically configure webadmin.properties:

```bash
# Windows
npm run configure:webadmin:win

# Linux/Mac/Git Bash
npm run configure:webadmin

# Or manually specify config directory for binary installation
npm run configure:webadmin:win C:\james-server\conf
```

**Manual Configuration (Advanced):**

For manual configuration, follow the instructions below:

### For Docker Setup (Recommended):

The `docker-compose.yml` is already configured to mount the config directory and JWT keys:

```yaml
volumes:
  - ./config:/root/conf  # Mount local config directory
  - ./jwt.public.pem:/root/conf/jwt.public.pem:ro  # Mount JWT public key
```

**To enable JWT authentication, edit `config/webadmin.properties`:**

```properties
# Enable JWT authentication
jwt.enable=true

# Point to your public key (already mounted in Docker)
jwt.publickeypem.url=file:///root/conf/jwt.public.pem

# Configure CORS to allow your dashboard
cors.enabled=true
cors.allowedOrigins=http://localhost:3000,http://localhost:5173
```

### For Binary Installation:

1. Navigate to your James server directory:
   ```bash
   cd C:\james-server\conf
   ```

2. Create or edit `webadmin.properties`:

```properties
# Enable WebAdmin
enabled=true
port=8000
host=0.0.0.0

# Enable JWT authentication
jwt.enable=true

# Point to your JWT public key (use absolute path)
jwt.publickeypem.url=file:///C:/path/to/mail-management-dashboard/jwt.public.pem

# Configure CORS
cors.enabled=true
cors.allowedOrigins=http://localhost:3000,http://localhost:5173
```

3. **Important**: Use absolute file paths for `jwt.publickeypem.url`
   - Windows: `file:///C:/path/to/file.pem`
   - Linux/Mac: `file:///absolute/path/to/file.pem`

4. Restart the James server to apply changes:
   ```bash
   # Binary installation
   cd C:\james-server\bin
   james.bat stop
   james.bat start
   
   # Docker
   docker restart james-server
   ```

### JWT Configuration Options:

- **`jwt.enable`**: `true` to enable JWT authentication, `false` to disable
- **`jwt.publickeypem.url`**: File URL to the JWT public key (must be PEM format)
- **`cors.enabled`**: Enable CORS for cross-origin requests
- **`cors.allowedOrigins`**: Comma-separated list of allowed origins

## Step 8: Configure Dashboard

Update your dashboard's environment configuration:

```env
VITE_JAMES_API_URL=http://localhost:8000
VITE_JWT_ENABLED=true
```

## Troubleshooting

### Common Issues:

1. **Port 25 blocked**: Use different SMTP port (587, 2525)
2. **Java not found**: Install Java 11+ and set JAVA_HOME
3. **WebAdmin not accessible**: Check firewall settings
4. **Permission denied**: Run as administrator

### Verify WebAdmin:

- Open browser to `http://localhost:8000`
- Should see James WebAdmin interface
- Test API: `http://localhost:8000/healthcheck`

## Next Steps:

1. Start James server
2. Update dashboard configuration
3. Test connection in dashboard
4. Create domains and users
5. Configure email clients
