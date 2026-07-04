# TaskFlow - Complete Setup & Development Guide

## 📋 Prerequisites

- Node.js v14+ and npm v6+
- MongoDB Atlas account (free tier available)
- Git
- A code editor (VS Code recommended)

## 🔧 Complete Setup Instructions

### Step 1: Clone or Create Project

```bash
# Create project folder
mkdir TaskFlow
cd TaskFlow

# Initialize git (optional)
git init
```

### Step 2: Backend Setup

```bash
# Create server directory
mkdir server
cd server

# Initialize npm
npm init -y

# Install dependencies
npm install express mongoose bcryptjs jsonwebtoken cors dotenv express-validator multer cloudinary socket.io nodemailer
npm install --save-dev nodemon

# Copy .env.example to .env
cp .env.example .env

# Edit .env with your MongoDB URI and other configs
```

#### MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/taskflow`
4. Add to `.env` as `MONGODB_URI`

### Step 3: Frontend Setup

```bash
# Go back to root
cd ../

# Create client directory using Vite
npm create vite@latest client -- --template react

# Enter client directory
cd client

# Install dependencies
npm install
npm install -D tailwindcss postcss autoprefixer
npm install axios react-router-dom redux @reduxjs/toolkit react-redux react-hot-toast react-icons date-fns react-calendar @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities

# Initialize Tailwind
npx tailwindcss init -p

# Copy .env.example to .env
cp .env.example .env
```

### Step 4: Environment Variables

#### Backend (.env)

```
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/taskflow
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

#### Frontend (.env)

```
VITE_API_URL=http://localhost:5000
```

## 🚀 Running the Application

### Terminal 1: Start Backend

```bash
cd server
npm run dev
# Server will run on http://localhost:5000
```

### Terminal 2: Start Frontend

```bash
cd client
npm run dev
# Frontend will run on http://localhost:5173
```

## 📝 Development Workflow

### Creating a New Feature

1. **Create branch** (if using git)

   ```bash
   git checkout -b feature/feature-name
   ```

2. **Backend**
   - Add model in `server/models/`
   - Add controller logic in `server/controllers/`
   - Add routes in `server/routes/`
   - Test with Postman/Insomnia

3. **Frontend**
   - Create components in `client/src/components/`
   - Create pages in `client/src/pages/`
   - Add Redux slices if needed
   - Create API service in `client/src/services/`
   - Test in browser

4. **Testing**

   ```bash
   # Backend tests
   cd server
   npm test

   # Frontend tests
   cd client
   npm test
   ```

## 🧪 Testing the APIs

### Using Postman/Insomnia

1. **Register User**

   ```
   POST http://localhost:5000/api/auth/register
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123",
     "confirmPassword": "password123"
   }
   ```

2. **Login User**

   ```
   POST http://localhost:5000/api/auth/login
   {
     "email": "john@example.com",
     "password": "password123"
   }
   ```

3. **Get Token** - Copy token from login response

4. **Create Project** (with Authorization header)
   ```
   POST http://localhost:5000/api/projects
   Headers: Authorization: Bearer <token>
   {
     "title": "My Project",
     "description": "Project description",
     "color": "#3b82f6"
   }
   ```

## 📚 Project Structure Breakdown

```
TaskFlow/
├── server/                          # Backend
│   ├── controllers/
│   │   ├── authController.js       # Auth logic
│   │   ├── projectController.js    # Project logic
│   │   ├── taskController.js       # Task logic
│   │   ├── commentController.js    # Comment logic
│   │   └── notificationController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Board.js
│   │   ├── Task.js
│   │   ├── Comment.js
│   │   └── Notification.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── taskRoutes.js
│   │   ├── commentRoutes.js
│   │   └── notificationRoutes.js
│   ├── middleware/
│   │   └── auth.js                # JWT verification
│   ├── config/
│   │   ├── database.js            # MongoDB connection
│   │   └── cloudinary.js          # Image storage
│   ├── utils/
│   │   └── jwt.js                 # JWT utilities
│   ├── index.js                   # Express app entry
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
└── client/                          # Frontend
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── LoginForm.jsx
    │   │   ├── RegisterForm.jsx
    │   │   ├── ProjectCard.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── Modal.jsx
    │   │   ├── LoadingSkeleton.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── ProjectsPage.jsx
    │   │   ├── BoardPage.jsx
    │   │   ├── NotificationsPage.jsx
    │   │   └── ProfilePage.jsx
    │   ├── redux/
    │   │   ├── store.js
    │   │   └── slices/
    │   │       ├── authSlice.js
    │   │       ├── projectSlice.js
    │   │       ├── taskSlice.js
    │   │       ├── notificationSlice.js
    │   │       └── uiSlice.js
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── authService.js
    │   │   ├── projectService.js
    │   │   ├── taskService.js
    │   │   ├── commentService.js
    │   │   └── notificationService.js
    │   ├── hooks/
    │   │   ├── useAuth.js
    │   │   ├── useProjects.js
    │   │   ├── useTasks.js
    │   │   └── useNotifications.js
    │   ├── utils/
    │   │   ├── dateUtils.js
    │   │   ├── validation.js
    │   │   └── helpers.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .eslintrc.json
    ├── .env
    ├── .gitignore
    ├── package.json
    └── README.md
```

## 🔐 Security Best Practices

1. **Never commit .env files** - Use .env.example instead
2. **Use HTTPS in production** - Get SSL certificate
3. **Hash passwords** - bcryptjs is already used
4. **Validate input** - Always validate on both ends
5. **Update dependencies** - Regularly run `npm update`
6. **Use strong JWT secret** - 32+ character random string

## 🚢 Deployment

### Backend (Heroku/Railway/Render)

```bash
# Add Procfile to server/
echo "web: node index.js" > server/Procfile

# Deploy to hosting platform
```

### Frontend (Vercel/Netlify)

```bash
cd client
npm run build
# Deploy dist folder to Vercel/Netlify
```

## 📊 Monitoring & Debugging

### Backend Logs

```bash
# Check console output in development
npm run dev
```

### Frontend DevTools

- Open DevTools: F12
- Redux DevTools: Install browser extension
- React DevTools: Install browser extension

## 🐛 Common Issues & Solutions

### Issue: CORS Error

```
Solution: Check CLIENT_URL in backend .env
Make sure frontend and backend ports are correct
```

### Issue: MongoDB Connection Failed

```
Solution: Verify MONGODB_URI
Check IP whitelist in MongoDB Atlas
Ensure network connection is stable
```

### Issue: Token Expired

```
Solution: User needs to login again
Token refresh logic should be implemented
```

### Issue: 404 on API Calls

```
Solution: Check if backend server is running
Verify API endpoint paths
Check if route is properly defined
```

## 📞 Support & Resources

- **MongoDB Docs**: https://docs.mongodb.com
- **Express Docs**: https://expressjs.com
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **Tailwind Docs**: https://tailwindcss.com

## ✅ Checklist Before Deployment

- [ ] Remove all console.logs
- [ ] Test all features locally
- [ ] Update .env.example files
- [ ] Create production .env files
- [ ] Set secure JWT_SECRET
- [ ] Configure CORS properly
- [ ] Test authentication flow
- [ ] Test all CRUD operations
- [ ] Check responsive design
- [ ] Test dark mode
- [ ] Update README files
- [ ] Push to GitHub
- [ ] Set up CI/CD (optional)
- [ ] Deploy backend
- [ ] Deploy frontend
- [ ] Test production URLs

---

**Happy Coding! 🚀**

For detailed API documentation, refer to [API_DOCS.md](./API_DOCS.md)
