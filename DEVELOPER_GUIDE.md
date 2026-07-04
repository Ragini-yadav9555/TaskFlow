# TaskFlow - Developer Quick Reference

## 🚀 Quick Commands

### Starting Development

```bash
# Backend
cd server
npm run dev      # Start server on :5000

# Frontend (new terminal)
cd client
npm run dev      # Start frontend on :5173
```

## 📝 File Locations

### Quick Navigation

| What             | Location                                  |
| ---------------- | ----------------------------------------- |
| Auth Logic       | `server/controllers/authController.js`    |
| Projects Logic   | `server/controllers/projectController.js` |
| Database Models  | `server/models/`                          |
| API Routes       | `server/routes/`                          |
| React Components | `client/src/components/`                  |
| Pages            | `client/src/pages/`                       |
| Redux Store      | `client/src/redux/`                       |
| API Services     | `client/src/services/`                    |

## 🔌 Adding a New Feature

### Backend Example: New Endpoint

1. **Create Controller** (server/controllers/newController.js)

```javascript
export const getItems = async (req, res) => {
  try {
    // Logic here
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

2. **Create Route** (server/routes/newRoutes.js)

```javascript
import express from "express";
import { getItems } from "../controllers/newController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();
router.get("/", verifyToken, getItems);
export default router;
```

3. **Add to Main Server** (server/index.js)

```javascript
import newRoutes from "./routes/newRoutes.js";
app.use("/api/new", newRoutes);
```

### Frontend Example: New Component

1. **Create Component** (client/src/components/NewComponent.jsx)

```javascript
export const NewComponent = () => {
  return <div>Component Content</div>;
};
```

2. **Create Service** (client/src/services/newService.js)

```javascript
import api from "./api";

export const newService = {
  getAll: async () => {
    const response = await api.get("/new");
    return response.data;
  },
};
```

3. **Add to Page** (client/src/pages/SomePage.jsx)

```javascript
import { NewComponent } from "../components/NewComponent";

export const SomePage = () => {
  return <NewComponent />;
};
```

## 🧪 Testing APIs

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass","confirmPassword":"pass"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass"}'

# With Token
curl -X GET http://localhost:5000/api/projects \
  -H "Authorization: Bearer TOKEN_HERE"
```

## 🐛 Debugging Tips

### Frontend

- Open DevTools: F12
- Check Network tab for API calls
- Check Redux state in Redux DevTools
- Check console for errors

### Backend

- Check terminal logs
- Use console.log() for debugging
- Install MongoDB Compass to view database

### Connection Issues

```bash
# Check if ports are in use
lsof -i :5000    # Backend
lsof -i :5173    # Frontend

# Kill a process
kill -9 <PID>
```

## 📦 Common npm Commands

```bash
# Install dependencies
npm install

# Install specific package
npm install package-name

# Update packages
npm update

# Remove package
npm uninstall package-name

# List installed packages
npm list
```

## 🔄 Redux State Flow

1. **Action dispatched** from component
2. **Reducer processes** the action
3. **State updated** in store
4. **Component re-renders** with new state
5. **UI updates** automatically

Example:

```javascript
// Dispatch action
dispatch(setProjects(data));

// Component reads state
const { projects } = useSelector((state) => state.projects);
```

## 🎨 Tailwind Classes Reference

```javascript
// Common utilities
<div className="p-4 m-2 rounded-lg shadow-md">
  <p className="text-lg font-bold text-gray-900">Text</p>
  <p className="text-sm text-gray-600">Subtitle</p>
</div>

// Responsive
<div className="flex flex-col md:flex-row lg:grid-cols-3">
  Content
</div>

// Dark Mode
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  Content
</div>
```

## 📊 API Response Patterns

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    /* data object */
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "error": {
    /* error details */
  }
}
```

## 🔐 Environment Variables Needed

**Backend (.env)**

```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**Frontend (.env)**

```
VITE_API_URL=http://localhost:5000
```

## 💾 Database Models Quick Reference

### User

```javascript
{
  (name, email, password, avatar, bio, role);
}
```

### Project

```javascript
{
  (title, description, color, owner, members);
}
```

### Task

```javascript
{
  (board,
    title,
    description,
    assignedTo,
    priority,
    dueDate,
    labels,
    attachments,
    checklist,
    isCompleted);
}
```

## 📱 Component Props Example

```javascript
<ProjectCard project={project} onDelete={handleDelete} />;

// In component
export const ProjectCard = ({ project, onDelete }) => {
  return <div onClick={() => onDelete(project._id)}>{project.title}</div>;
};
```

## 🎯 Common Patterns

### Fetching Data

```javascript
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await service.getAll();
      dispatch(setData(response.data));
    } catch (error) {
      toast.error(error.message);
    }
  };
  fetchData();
}, []);
```

### Form Handling

```javascript
const [formData, setFormData] = useState({ field: "" });

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  // Submit data
};
```

### Error Handling

```javascript
try {
  // Operation
  toast.success("Success message");
} catch (error) {
  toast.error(error.response?.data?.message || "Error");
}
```

## 📚 Useful Links

- **React Docs**: https://react.dev
- **Tailwind**: https://tailwindcss.com
- **Redux Toolkit**: https://redux-toolkit.js.org
- **Express**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **MDN**: https://developer.mozilla.org

## ⚡ Performance Tips

1. Use `useMemo` for expensive calculations
2. Use `useCallback` for event handlers
3. Implement pagination for large lists
4. Lazy load components with React.lazy
5. Optimize images
6. Remove unused dependencies

## 🔒 Security Reminders

- ✅ Never expose JWT_SECRET in frontend
- ✅ Always validate input on server
- ✅ Use HTTPS in production
- ✅ Hash passwords (already done)
- ✅ Validate file uploads
- ✅ Sanitize user inputs

## 📋 Pre-Deployment Checklist

- [ ] Remove console.logs
- [ ] Test all features
- [ ] Check responsive design
- [ ] Verify all links work
- [ ] Check error handling
- [ ] Update .env files
- [ ] Review security
- [ ] Test on different browsers
- [ ] Check performance
- [ ] Run linter: `npm run lint`

## 🚀 Deployment Commands

```bash
# Build frontend
cd client
npm run build

# Deploy to Vercel (after setup)
vercel deploy --prod

# Deploy backend to Heroku (after setup)
git push heroku main
```

---

**Quick Reference for TaskFlow Development**

Keep this handy while developing! 📖
