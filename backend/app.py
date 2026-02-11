from flask import Flask, jsonify, request
from flask_cors import CORS
from database import db, init_db
from models import Todo

# Initialize Flask app
app = Flask(__name__)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///todos.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'dev-secret-key-change-in-production'

# Enable CORS for all routes
CORS(app)

# Initialize database
init_db(app)


# ============================================
# API Routes
# ============================================

@app.route('/api/todos', methods=['GET'])
def get_todos():
    """
    Get all todos from the database.
    
    Returns:
        JSON response with list of todos
    """
    try:
        todos = Todo.query.all()
        return jsonify({
            'todos': [todo.to_dict() for todo in todos]
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/todos/<int:todo_id>', methods=['GET'])
def get_todo(todo_id):
    """
    Get a single todo by ID.
    
    Args:
        todo_id: ID of the todo to retrieve
        
    Returns:
        JSON response with todo data or error
    """
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({'error': 'Todo not found'}), 404
        
        return jsonify(todo.to_dict()), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/todos', methods=['POST'])
def create_todo():
    """
    Create a new todo.
    
    Expected JSON body:
        {
            "title": "Task title",
            "description": "Task description (optional)"
        }
        
    Returns:
        JSON response with created todo or error
    """
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('title'):
            return jsonify({'error': 'Title is required'}), 400
        
        # Create new todo
        new_todo = Todo.from_dict(data)
        
        # Add to database
        db.session.add(new_todo)
        db.session.commit()
        
        return jsonify({
            'message': 'Todo created successfully',
            'todo': new_todo.to_dict()
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    """
    Update an existing todo.
    
    Args:
        todo_id: ID of the todo to update
        
    Expected JSON body:
        {
            "title": "Updated title",
            "description": "Updated description",
            "completed": true
        }
        
    Returns:
        JSON response with updated todo or error
    """
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({'error': 'Todo not found'}), 404
        
        data = request.get_json()
        
        # Update fields if provided
        if 'title' in data:
            if not data['title']:
                return jsonify({'error': 'Title cannot be empty'}), 400
            todo.title = data['title']
        
        if 'description' in data:
            todo.description = data['description']
        
        if 'completed' in data:
            todo.completed = bool(data['completed'])
        
        # Commit changes
        db.session.commit()
        
        return jsonify({
            'message': 'Todo updated successfully',
            'todo': todo.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    """
    Delete a todo by ID.
    
    Args:
        todo_id: ID of the todo to delete
        
    Returns:
        JSON response with success message or error
    """
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({'error': 'Todo not found'}), 404
        
        db.session.delete(todo)
        db.session.commit()
        
        return jsonify({
            'message': 'Todo deleted successfully'
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@app.route('/api/todos/<int:todo_id>/toggle', methods=['PATCH'])
def toggle_todo(todo_id):
    """
    Toggle the completed status of a todo.
    
    Args:
        todo_id: ID of the todo to toggle
        
    Returns:
        JSON response with updated todo or error
    """
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({'error': 'Todo not found'}), 404
        
        # Toggle completed status
        todo.completed = not todo.completed
        db.session.commit()
        
        return jsonify({
            'message': 'Todo status toggled',
            'todo': todo.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


# ============================================
# Health Check Route
# ============================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """
    Health check endpoint to verify API is running.
    
    Returns:
        JSON response with status
    """
    return jsonify({
        'status': 'healthy',
        'message': 'Todo API is running'
    }), 200


# ============================================
# Error Handlers
# ============================================

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors."""
    return jsonify({'error': 'Endpoint not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors."""
    db.session.rollback()
    return jsonify({'error': 'Internal server error'}), 500


# ============================================
# Run Application
# ============================================

if __name__ == '__main__':
    print("Starting Flask Todo API...")
    print("API will be available at: http://localhost:5000")
    print("Health check: http://localhost:5000/api/health")
    print("Todos endpoint: http://localhost:5000/api/todos")
    app.run(debug=True, host='0.0.0.0', port=5000)

# Made with Bob
