const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

// Mock health check endpoint
app.get('/healthcheck', (req, res) => {
  res.json({
    status: 'healthy',
    checks: [
      {
        componentName: 'Cassandra backend',
        escapedComponentName: 'Cassandra%20backend',
        status: 'healthy',
        cause: null
      },
      {
        componentName: 'MailReceptionCheck',
        escapedComponentName: 'MailReceptionCheck',
        status: 'healthy',
        cause: null
      }
    ]
  });
});

// Mock domains endpoint
app.get('/domains', (req, res) => {
  res.json(['example.com', 'test.com']);
});

// Mock users endpoint
app.get('/users', (req, res) => {
  res.json([
    { username: 'admin@example.com' },
    { username: 'user@example.com' }
  ]);
});

// Mock mailboxes endpoint
app.get('/users/:username/mailboxes', (req, res) => {
  res.json([
    {
      name: 'INBOX',
      namespace: 'Personal',
      user: req.params.username,
      messageCount: 5,
      unreadCount: 2,
      totalSize: 1024000
    }
  ]);
});

// Mock tasks endpoint
app.get('/tasks', (req, res) => {
  res.json([
    {
      taskId: 'task-123',
      type: 'MailProcessing',
      status: 'completed',
      submittedDate: new Date().toISOString(),
      completedDate: new Date().toISOString()
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Mock James WebAdmin API running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('- GET /healthcheck');
  console.log('- GET /domains');
  console.log('- GET /users');
  console.log('- GET /users/:username/mailboxes');
  console.log('- GET /tasks');
});
