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

## Step 6: Configure Dashboard

Update your dashboard's environment configuration:

```env
VITE_JAMES_API_URL=http://localhost:8000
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
