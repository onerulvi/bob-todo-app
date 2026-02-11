# 📝 Todo Application

A full-stack todo application with a Python Flask backend and modern JavaScript frontend.

![Todo App](https://img.shields.io/badge/Status-Ready-success)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## 🌟 Features

### Backend (Flask)
- ✅ RESTful API with full CRUD operations
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend integration
- ✅ Comprehensive error handling
- ✅ Input validation
- ✅ Health check endpoint

### Frontend (Vanilla JS)
- ✅ Modern, responsive design
- ✅ Real-time statistics
- ✅ Filter functionality (All, Active, Completed)
- ✅ Toast notifications
- ✅ Loading and empty states
- ✅ Mobile-friendly interface
- ✅ Smooth animations

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── models.py           # Database models
│   ├── database.py         # Database initialization
│   ├── requirements.txt    # Python dependencies
│   ├── .gitignore         # Git ignore rules
│   ├── README.md          # Backend documentation
│   └── API_ENDPOINTS.md   # API documentation
│
├── frontend/
│   ├── index.html         # Main HTML structure
│   ├── styles.css         # Responsive CSS styling
│   ├── app.js             # JavaScript application logic
│   └── README.md          # Frontend documentation
│
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser

### 1. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend will be available at: **http://localhost:5000**

### 2. Setup Frontend

```bash
# Navigate to frontend directory
cd frontend

# Option 1: Use Live Server (VS Code extension)
# Right-click index.html → "Open with Live Server"

# Option 2: Use Python HTTP server
python -m http.server 8000
# Then open: http://localhost:8000

# Option 3: Open directly in browser
open index.html  # macOS
start index.html # Windows
```

### 3. Start Using the App

1. Open the frontend in your browser
2. Add your first todo
3. Mark todos as complete
4. Filter and manage your tasks

## 🔌 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| POST | `/todos` | Create a new todo |
| GET | `/todos/<id>` | Get a single todo |
| PUT | `/todos/<id>` | Update a todo |
| DELETE | `/todos/<id>` | Delete a todo |
| PATCH | `/todos/<id>/toggle` | Toggle completion status |
| GET | `/health` | Health check |

### Example Requests

#### Create a Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

#### Get All Todos
```bash
curl http://localhost:5000/api/todos
```

#### Update a Todo
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

#### Delete a Todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## 🗄️ Database Schema

### Todo Model

| Field | Type | Description |
|-------|------|-------------|
| id | Integer | Primary key (auto-increment) |
| title | String(200) | Todo title (required) |
| description | Text | Todo description (optional) |
| completed | Boolean | Completion status (default: false) |
| created_at | DateTime | Creation timestamp |

## 🎨 Frontend Features

### User Interface
- Clean, modern design with gradient header
- Card-based layout for todos
- Responsive design for all screen sizes
- Smooth animations and transitions

### Functionality
- Add todos with title and optional description
- Mark todos as complete/incomplete
- Delete todos with confirmation
- Filter todos (All, Active, Completed)
- Real-time statistics display
- Toast notifications for user feedback

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface
- Optimized for all devices

## 🛠️ Technology Stack

### Backend
- **Python 3.8+**: Programming language
- **Flask 3.0**: Web framework
- **Flask-SQLAlchemy**: ORM for database operations
- **Flask-CORS**: Cross-Origin Resource Sharing
- **SQLite**: Lightweight database

### Frontend
- **HTML5**: Structure
- **CSS3**: Styling with modern features
- **JavaScript (ES6+)**: Application logic
- **Fetch API**: HTTP requests

## 📝 Development

### Backend Development

```bash
cd backend
source venv/bin/activate  # Activate virtual environment
python app.py             # Run with auto-reload
```

### Frontend Development

Make changes to:
- `index.html` for structure
- `styles.css` for styling
- `app.js` for functionality

Refresh browser to see changes.

### Testing

#### Backend Testing
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test CRUD operations
curl http://localhost:5000/api/todos
```

#### Frontend Testing
1. Open browser DevTools
2. Test all CRUD operations
3. Check console for errors
4. Test on different screen sizes

## 🚢 Deployment

### Backend Deployment Options

1. **Heroku**
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

2. **Railway**
   - Connect GitHub repository
   - Deploy automatically

3. **PythonAnywhere**
   - Upload files
   - Configure WSGI

### Frontend Deployment Options

1. **Netlify**
   - Drag and drop `frontend` folder
   - Update API URL in `app.js`

2. **Vercel**
   - Connect GitHub repository
   - Deploy automatically

3. **GitHub Pages**
   - Push to `gh-pages` branch
   - Enable in repository settings

### Production Checklist

- [ ] Update `SECRET_KEY` in backend
- [ ] Change database to PostgreSQL
- [ ] Update `API_BASE_URL` in frontend
- [ ] Enable HTTPS
- [ ] Set proper CORS origins
- [ ] Add rate limiting
- [ ] Set up monitoring
- [ ] Configure backups

## 🔒 Security

- Input validation on backend
- XSS protection with HTML escaping
- CORS properly configured
- SQL injection prevention (SQLAlchemy)
- Environment variables for secrets

## 📚 Documentation

- [Backend README](backend/README.md) - Backend setup and API details
- [Frontend README](frontend/README.md) - Frontend features and customization
- [API Endpoints](backend/API_ENDPOINTS.md) - Detailed API documentation

## 🐛 Troubleshooting

### Backend Issues

**Port already in use:**
```python
# Change port in app.py
app.run(debug=True, port=5001)
```

**Database errors:**
```bash
# Delete database and restart
rm backend/todos.db
python backend/app.py
```

### Frontend Issues

**API not connecting:**
1. Check backend is running
2. Verify `API_BASE_URL` in `app.js`
3. Check browser console for CORS errors

**Styling not loading:**
1. Clear browser cache
2. Check file paths in `index.html`
3. Verify `styles.css` exists

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Categories/tags for todos
- [ ] Due dates and reminders
- [ ] Priority levels
- [ ] Search functionality
- [ ] Dark mode
- [ ] Drag and drop reordering
- [ ] Export/import functionality
- [ ] Real-time updates with WebSockets
- [ ] Mobile app (React Native)

## 📄 License

MIT License - feel free to use this project for learning or production.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions:
1. Check the documentation
2. Review troubleshooting section
3. Create an issue in the repository

## 🙏 Acknowledgments

Built with modern web technologies and best practices.

---

**Happy Task Managing! 🎉**