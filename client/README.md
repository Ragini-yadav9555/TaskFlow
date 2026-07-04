# TaskFlow Client - Frontend

React + Vite frontend for TaskFlow project management application.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 📦 Dependencies

### Core

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Client-side routing

### State Management

- **redux** - State management
- **@reduxjs/toolkit** - Redux toolkit
- **react-redux** - React Redux bindings

### UI & Styling

- **tailwindcss** - Utility-first CSS
- **react-icons** - Icon library
- **react-hot-toast** - Toast notifications

### HTTP & Data

- **axios** - HTTP client
- **date-fns** - Date utilities

### Drag & Drop

- **@dnd-kit/core** - Drag and drop
- **@dnd-kit/sortable** - Sortable implementation

## 📁 Directory Structure

```
client/
├── src/
│   ├── components/    # Reusable components
│   ├── pages/         # Page components
│   ├── redux/
│   │   └── slices/    # Redux slices
│   ├── services/      # API services
│   ├── hooks/         # Custom hooks
│   ├── utils/         # Helper functions
│   ├── App.jsx        # Main app
│   ├── index.css      # Global styles
│   └── main.jsx       # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🎨 Components

### Layout

- `Header` - Top navigation bar
- `Sidebar` - Left sidebar navigation
- `ProtectedRoute` - Route protection wrapper

### Forms

- `LoginForm` - User login
- `RegisterForm` - User registration

### Cards

- `ProjectCard` - Project display
- `TaskCard` - Task display
- `Modal` - Modal dialog

### Utilities

- `LoadingSkeleton` - Loading state
- `CardSkeleton` - Card loading

## 📄 Pages

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Main dashboard
- `/projects` - Projects list
- `/projects/:id` - Kanban board
- `/notifications` - Notifications
- `/profile` - User profile

## 🔐 Authentication

Uses JWT tokens stored in localStorage. Requests include token in Authorization header.

## 🎯 Redux Store

### Slices

- **auth** - User authentication state
- **projects** - Projects data
- **tasks** - Tasks data
- **notifications** - Notifications
- **ui** - UI state (dark mode, sidebar)

## 🔧 Configuration

### API Base URL

Update in `src/services/api.js`

### Tailwind Config

Customize in `tailwind.config.js`

### Vite Config

Update in `vite.config.js`

## 🌙 Dark Mode

- Toggle with button in sidebar
- Stored in localStorage
- Uses `dark` class on html element

## 📱 Responsive Design

- Mobile: Full-width
- Tablet: Adjusted layouts
- Desktop: Full experience

## 🧪 Development Tips

1. **Redux DevTools** - Install Redux DevTools browser extension
2. **React DevTools** - Install React DevTools browser extension
3. **API Testing** - Use Postman or Insomnia

## 🚨 Common Issues

### Blank Page

- Check browser console for errors
- Verify API server is running
- Clear cache and hard refresh

### API Errors

- Check backend server status
- Verify `.env` configuration
- Check CORS settings

### Styling Issues

- Rebuild Tailwind: `npm run dev`
- Clear node_modules: `rm -rf node_modules && npm install`

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Redux Toolkit](https://redux-toolkit.js.org)

---

Built with ❤️ using React + Vite
