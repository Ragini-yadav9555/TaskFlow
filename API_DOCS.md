# TaskFlow - API Documentation

Complete API reference for TaskFlow backend.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints except `/auth/register` and `/auth/login` require JWT token in header:

```
Authorization: Bearer <token>
```

## Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "message": "Success/error message",
  "data": {}
}
```

---

## Authentication Endpoints

### Register User

```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    /* user object */
  },
  "token": "jwt_token"
}
```

### Login User

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    /* user object */
  },
  "token": "jwt_token"
}
```

### Get Profile

```http
GET /auth/profile
Authorization: Bearer <token>
```

### Update Profile

```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "bio": "Project manager",
  "avatar": "image_url"
}
```

### Change Password

```http
POST /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword",
  "confirmPassword": "newpassword"
}
```

---

## Project Endpoints

### Get All Projects

```http
GET /projects
Authorization: Bearer <token>
```

### Get Single Project

```http
GET /projects/:id
Authorization: Bearer <token>
```

### Create Project

```http
POST /projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Project",
  "description": "Project description",
  "color": "#3b82f6"
}
```

### Update Project

```http
PUT /projects/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "color": "#8b5cf6"
}
```

### Delete Project

```http
DELETE /projects/:id
Authorization: Bearer <token>
```

### Add Member to Project

```http
POST /projects/:projectId/members
Authorization: Bearer <token>
Content-Type: application/json

{
  "memberId": "user_id"
}
```

### Remove Member from Project

```http
DELETE /projects/:projectId/members/:memberId
Authorization: Bearer <token>
```

---

## Task Endpoints

### Get Tasks by Board

```http
GET /tasks/board/:boardId
Authorization: Bearer <token>
```

### Get Single Task

```http
GET /tasks/:id
Authorization: Bearer <token>
```

### Create Task

```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "boardId": "board_id",
  "title": "Task Title",
  "description": "Task description",
  "priority": "high",
  "dueDate": "2024-12-31",
  "labels": ["bug", "urgent"]
}
```

### Update Task

```http
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "priority": "medium",
  "assignedTo": "user_id",
  "dueDate": "2024-12-25"
}
```

### Delete Task

```http
DELETE /tasks/:id
Authorization: Bearer <token>
```

### Move Task

```http
PUT /tasks/:id/move
Authorization: Bearer <token>
Content-Type: application/json

{
  "boardId": "new_board_id",
  "order": 0
}
```

### Complete Task

```http
PUT /tasks/:id/complete
Authorization: Bearer <token>
```

### Add Checklist Item

```http
POST /tasks/:id/checklist
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Subtask title"
}
```

---

## Comment Endpoints

### Get Comments for Task

```http
GET /comments/task/:taskId
Authorization: Bearer <token>
```

### Create Comment

```http
POST /comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "taskId": "task_id",
  "message": "Comment text",
  "mentions": ["user_id_1", "user_id_2"]
}
```

### Update Comment

```http
PUT /comments/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "Updated comment"
}
```

### Delete Comment

```http
DELETE /comments/:id
Authorization: Bearer <token>
```

---

## Notification Endpoints

### Get All Notifications

```http
GET /notifications
Authorization: Bearer <token>
```

### Get Unread Count

```http
GET /notifications/unread/count
Authorization: Bearer <token>
```

### Mark as Read

```http
PUT /notifications/:id/read
Authorization: Bearer <token>
```

### Mark All as Read

```http
PUT /notifications/read/all
Authorization: Bearer <token>
```

### Delete Notification

```http
DELETE /notifications/:id
Authorization: Bearer <token>
```

---

## Error Codes

| Code | Meaning      |
| ---- | ------------ |
| 200  | OK           |
| 201  | Created      |
| 400  | Bad Request  |
| 401  | Unauthorized |
| 403  | Forbidden    |
| 404  | Not Found    |
| 409  | Conflict     |
| 500  | Server Error |

---

## Rate Limiting (Future)

Currently no rate limiting. Will be implemented in production.

---

## Versioning

Current API Version: 1.0

Future versions will be available at `/api/v2/`, `/api/v3/`, etc.

---

## Examples

### Complete Authentication Flow

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# 2. Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# 3. Create Project (with token)
curl -X POST http://localhost:5000/api/projects \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "description": "A new project",
    "color": "#3b82f6"
  }'

# 4. Create Task
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "boardId": "board_id",
    "title": "Important Task",
    "priority": "high"
  }'
```

---

For implementation examples, see the client services in `client/src/services/`
