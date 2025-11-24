# James Mail Management Dashboard

A modern web-based administration dashboard for Apache James Mail Server, built with React, TypeScript, and Tailwind CSS.

## Features

### Core Management

- 🏥 **Health Monitoring** - Real-time health checks for all James components
- 👥 **User Management** - Create, update, delete, and manage mail users
- 🌐 **Domain Administration** - Full domain lifecycle management
- 📬 **Mailbox Management** - View and manage user mailboxes
- 📊 **Quota Management** - Set and monitor storage quotas (users, domains, global)

### Advanced Features

- 📧 **Mail Queue Management** - Monitor and manage mail queues
- 📦 **Mail Repository Administration** - Manage mail repositories
- ⚙️ **Task Management** - Monitor background tasks and operations
- 🔌 **Server Administration** - Reload certificates, disconnect users, view connections
- 🗑️ **Deleted Messages Vault** - Manage deleted messages
- 📬 **DropList Management** - Configure spam/rejection lists
- 🔄 **Address Mappings** - Aliases, forwards, groups, and regex mappings

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Prerequisites

- Node.js >= 18.x
- npm or yarn
- Apache James Mail Server with WebAdmin enabled

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd mail-management-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Generate JWT keys (for production JWT authentication):

```bash
npm run generate:jwt-keys
```

**Note**: This creates ES256 (P-256) keys compatible with OpenSSL:
- `jwt.private.pem` - Keep secure, never commit to version control
- `jwt.public.pem` - Used for JWT verification

4. Configure WebAdmin (if using Docker with JWT):

The `config/webadmin.properties` file is already set up. For JWT authentication:

```bash
# Edit the webadmin.properties to enable JWT
# Set jwt.enable=true and configure the public key path
```

**For detailed WebAdmin configuration, see [JAMES_SETUP_GUIDE.md](JAMES_SETUP_GUIDE.md#step-7-configure-webadmin-webadminproperties)**

5. Create environment configuration:

```bash
cp .env.example .env
```

6. Configure your James WebAdmin API URL in `.env`:

```env
VITE_JAMES_API_URL=http://your-james-server:8000
VITE_JWT_ENABLED=true
```

## Development

Start the development server:

```bash
npm run dev
```

The dashboard will be available at `http://localhost:3000`

## Building for Production

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
mail-management-dashboard/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Common components (buttons, inputs, etc.)
│   │   ├── layout/         # Layout components (sidebar, header, etc.)
│   │   └── features/       # Feature-specific components
│   ├── pages/              # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Users.tsx
│   │   ├── Domains.tsx
│   │   ├── Mailboxes.tsx
│   │   ├── Quotas.tsx
│   │   └── ...
│   ├── services/           # API services
│   │   ├── api.ts         # Axios instance
│   │   ├── health.ts      # Health check API
│   │   ├── users.ts       # User management API
│   │   ├── domains.ts     # Domain management API
│   │   └── ...
│   ├── stores/            # Zustand stores
│   │   ├── authStore.ts
│   │   └── configStore.ts
│   ├── types/             # TypeScript types
│   ├── utils/             # Utility functions
│   ├── hooks/             # Custom React hooks
│   ├── App.tsx            # Main App component
│   └── main.tsx           # Application entry point
├── public/                # Static assets
└── index.html            # HTML template
```

## API Configuration

The dashboard communicates with James WebAdmin API. Key endpoints include:

- `/healthcheck` - Health monitoring
- `/domains` - Domain management
- `/users` - User management
- `/mailboxes` - Mailbox operations
- `/quota` - Quota management
- `/mailQueues` - Queue management
- `/tasks` - Task monitoring
- `/servers` - Server administration

**Security Note**: If JWT is disabled on James (default), ensure the WebAdmin API is not publicly accessible as authentication won't be enforced.

## Authentication

This dashboard uses localStorage-based authentication. Configure your credentials through the login interface.

**Important**: The James WebAdmin API requires proper security configuration in production environments.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License

## Support

For issues related to:

- **Dashboard**: Open an issue in this repository
- **James WebAdmin API**: Visit [Apache James Documentation](https://james.apache.org/server/manage-webadmin.html)

## Roadmap

- [ ] WebSocket support for real-time updates
- [ ] Advanced filtering and search
- [ ] Bulk operations
- [ ] Export/Import functionality
- [ ] Custom dashboards and widgets
- [ ] Email template management
- [ ] Audit logging
- [ ] Multi-language support
