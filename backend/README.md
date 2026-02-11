# Flask Todo API Backend

A RESTful API backend for a todo application built with Flask and SQLAlchemy.

## Features

- ✅ Full CRUD operations for todos
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend integration
- ✅ RESTful API design
- ✅ Error handling and validation
- ✅ Toggle todo completion status

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

## Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

1. **Start the Flask development server:**
   ```bash
   python app.py
   ```

2. **The API will be available at:**
   ```
   http://localhost:5000
   ```

3. **Test the health check endpoint:**
   ```bash
   curl http://localhost:5000/api/health
   ```

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| GET | `/todos/<id>` | Get a single todo |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/<id>` | Update a todo |
| DELETE | `/todos/<id>` | Delete a todo |
| PATCH | `/todos/<id>/toggle` | Toggle todo completion |
| GET | `/health` | Health check |

### Example Requests

#### Get All Todos
```bash
curl http://localhost:5000/api/todos
```

#### Create a Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

#### Update a Todo
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread, cheese", "completed": true}'
```

#### Toggle Todo Status
```bash
curl -X PATCH http://localhost:5000/api/todos/1/toggle
```

#### Delete a Todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Database Schema

### Todo Model

| Field | Type | Description |
|-------|------|-------------|
| id | Integer | Primary key (auto-increment) |
| title | String(200) | Todo title (required) |
| description | Text | Todo description (optional) |
| completed | Boolean | Completion status (default: false) |
| created_at | DateTime | Creation timestamp |

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # Database models
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Response Format

### Success Response
```json
{
  "message": "Todo created successfully",
  "todo": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-02-08T00:00:00"
  }
}
```

### Error Response
```json
{
  "error": "Todo not found"
}
```

## HTTP Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Development

### Running in Debug Mode
The application runs in debug mode by default when using `python app.py`. This enables:
- Auto-reload on code changes
- Detailed error messages
- Interactive debugger

### Database Location
The SQLite database file is created at:
```
backend/todos.db
```

### Resetting the Database
To reset the database, simply delete the `todos.db` file and restart the application:
```bash
rm todos.db
python app.py
```

## Testing with Postman

1. Import the following endpoints into Postman
2. Set the base URL to `http://localhost:5000/api`
3. Test each endpoint with sample data

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify the port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### CORS Issues
CORS is enabled for all origins by default. To restrict origins in production, modify `app.py`:
```python
CORS(app, origins=['https://your-frontend-domain.com'])
```

### Database Errors
If you encounter database errors:
1. Delete the `todos.db` file
2. Restart the application
3. The database will be recreated automatically

## Production Deployment

For production deployment:

1. **Set environment variables:**
   ```bash
   export FLASK_ENV=production
   export SECRET_KEY=your-secret-key-here
   ```

2. **Use a production WSGI server:**
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

3. **Use PostgreSQL instead of SQLite:**
   Update `app.py`:
   ```python
   app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:pass@host:port/dbname'
   ```

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.