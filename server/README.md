# TaskFlow Server - Backend API

Express.js backend for TaskFlow project management application.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Environment Setup

```bash
cp .env.example .env
```

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

## 📝 Environment Variables

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Optional
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## 📁 Directory Structure

```
server/
├── controllers/      # Request handlers
├── models/          # MongoDB schemas
├── routes/          # API routes
├── middleware/      # Express middleware
├── config/          # Configuration files
├── utils/           # Helper functions
├── index.js         # Entry point
└── package.json
```

## 🔌 API Endpoints

All endpoints require JWT authentication (except register/login).

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Projects

- `GET /api/projects` - List user's projects
- `GET /api/projects/:id` - Get project details
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add member
- `DELETE /api/projects/:id/members/:memberId` - Remove member

### Tasks

- `GET /api/tasks/board/:boardId` - Get board tasks
- `GET /api/tasks/:id` - Get task details
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/:id/move` - Move task
- `PUT /api/tasks/:id/complete` - Complete task
- `POST /api/tasks/:id/checklist` - Add checklist item

### Comments

- `GET /api/comments/task/:taskId` - Get task comments
- `POST /api/comments` - Create comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

### Notifications

- `GET /api/notifications` - Get notifications
- `GET /api/notifications/unread/count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read/all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- CORS protection
- Input validation
- Protected routes
- HTTP-only cookies (optional)

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **cors** - CORS middleware
- **dotenv** - Environment variables
- **multer** - File uploads
- **cloudinary** - Image storage

## 🛠️ Development

### Available Scripts

```bash
# Development server with auto-reload
npm run dev

# Production server
npm start

# Run tests (if configured)
npm test
```

## 📚 Models

### User

- name, email, password, avatar, bio, role

### Project

- title, description, color, owner, members

### Board

- project, title, color, order

### Task

- board, title, description, assignedTo, priority, dueDate, labels, attachments, checklist

### Comment

- task, user, message, mentions

### Notification

- sender, receiver, type, title, message, isRead

## 🚨 Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": {}
}
```

## 📞 Support

For issues or questions, create an issue in the repository.
