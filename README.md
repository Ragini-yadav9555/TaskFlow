# TaskFlow - Project Management Tool

A modern, production-ready project management and task tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## ✨ Features

### Core Features

- **User Authentication** - Secure registration, login, and JWT-based authentication
- **Project Management** - Create, edit, delete, and manage projects
- **Kanban Board** - Interactive drag-and-drop task management with multiple columns
- **Task Management** - Create, assign, prioritize, and track tasks
- **Comments System** - Collaborate with team members through task comments
- **Notifications** - Real-time notifications for task assignments and updates
- **Team Collaboration** - Invite team members and manage permissions
- **Dashboard** - Overview of projects, tasks, and activity
- **Dark Mode** - Built-in dark mode support

### Advanced Features

- **Priority Levels** - Low, Medium, High, Urgent
- **Task Labels** - Organize tasks with custom labels
- **Due Dates** - Set and track task deadlines
- **Checklists** - Add subtasks to tasks
- **File Attachments** - Upload and attach files to tasks
- **User Profiles** - Manage profile information and settings
- **Search & Filter** - Find tasks and projects quickly
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Image Storage**: Cloudinary (optional)

### Frontend

- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Icons**: React Icons
- **UI Components**: Custom components
- **Drag & Drop**: @dnd-kit
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns

## 📁 Project Structure

```
TaskFlow/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── redux/         # Redux store and slices
│   │   ├── services/      # API services
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── server/                # Express backend
    ├── controllers/       # Route controllers
    ├── models/           # MongoDB schemas
    ├── routes/           # API routes
    ├── middleware/       # Express middleware
    ├── config/           # Configuration files
    ├── utils/            # Utility functions
    ├── index.js          # Entry point
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn package manager

### Backend Setup

1. **Navigate to server directory**

   ```bash
   cd server
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create `.env` file** (Copy from `.env.example`)

   ```bash
   cp .env.example .env
   ```

4. **Update environment variables**

   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```

5. **Start the server**

   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**

   ```bash
   cd client
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint                    | Description              |
| ------ | --------------------------- | ------------------------ |
| POST   | `/api/auth/register`        | Register new user        |
| POST   | `/api/auth/login`           | Login user               |
| GET    | `/api/auth/profile`         | Get current user profile |
| PUT    | `/api/auth/profile`         | Update user profile      |
| POST   | `/api/auth/change-password` | Change password          |

### Project Endpoints

| Method | Endpoint                              | Description           |
| ------ | ------------------------------------- | --------------------- |
| GET    | `/api/projects`                       | Get all projects      |
| GET    | `/api/projects/:id`                   | Get project by ID     |
| POST   | `/api/projects`                       | Create new project    |
| PUT    | `/api/projects/:id`                   | Update project        |
| DELETE | `/api/projects/:id`                   | Delete project        |
| POST   | `/api/projects/:id/members`           | Add member to project |
| DELETE | `/api/projects/:id/members/:memberId` | Remove member         |

### Task Endpoints

| Method | Endpoint                    | Description              |
| ------ | --------------------------- | ------------------------ |
| GET    | `/api/tasks/board/:boardId` | Get tasks by board       |
| GET    | `/api/tasks/:id`            | Get task by ID           |
| POST   | `/api/tasks`                | Create new task          |
| PUT    | `/api/tasks/:id`            | Update task              |
| DELETE | `/api/tasks/:id`            | Delete task              |
| PUT    | `/api/tasks/:id/move`       | Move task between boards |
| PUT    | `/api/tasks/:id/complete`   | Mark task as complete    |
| POST   | `/api/tasks/:id/checklist`  | Add checklist item       |

### Comment Endpoints

| Method | Endpoint                     | Description           |
| ------ | ---------------------------- | --------------------- |
| GET    | `/api/comments/task/:taskId` | Get comments for task |
| POST   | `/api/comments`              | Create comment        |
| PUT    | `/api/comments/:id`          | Update comment        |
| DELETE | `/api/comments/:id`          | Delete comment        |

### Notification Endpoints

| Method | Endpoint                          | Description           |
| ------ | --------------------------------- | --------------------- |
| GET    | `/api/notifications`              | Get all notifications |
| GET    | `/api/notifications/unread/count` | Get unread count      |
| PUT    | `/api/notifications/:id/read`     | Mark as read          |
| PUT    | `/api/notifications/read/all`     | Mark all as read      |
| DELETE | `/api/notifications/:id`          | Delete notification   |

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Each request to protected endpoints requires a valid token in the Authorization header:

```
Authorization: Bearer <token>
```

## 🎨 Customization

### Colors and Themes

Edit `client/tailwind.config.js` to customize colors and themes.

### API Base URL

Update the API base URL in `client/src/services/api.js` if needed.

## 📦 Building for Production

### Backend

```bash
cd server
npm start
```

### Frontend

```bash
cd client
npm run build
```

The build output will be in `client/dist/`

## 🐛 Troubleshooting

### MongoDB Connection Issues

- Verify MongoDB URI in `.env`
- Check IP whitelist in MongoDB Atlas
- Ensure network connection is stable

### CORS Issues

- Update `CLIENT_URL` in backend `.env`
- Check CORS configuration in `server/index.js`

### Port Already in Use

- Change `PORT` in `.env` or use `lsof -i :5000` to find and kill process

## 🚀 Future Enhancements

- [ ] Real-time updates with Socket.io
- [ ] Email notifications
- [ ] Advanced reporting and analytics
- [ ] Calendar view for tasks
- [ ] Project templates
- [ ] Advanced permissions system
- [ ] Mobile app (React Native)
- [ ] GraphQL API

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@taskflow.com or create an issue in the repository.

---

**Built with ❤️ using MERN Stack**
