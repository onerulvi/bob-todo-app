// ============================================
// Configuration
// ============================================

const API_BASE_URL = 'http://localhost:5000/api';

// ============================================
// State Management
// ============================================

let todos = [];
let currentFilter = 'all';

// ============================================
// DOM Elements
// ============================================

const todoForm = document.getElementById('todo-form');
const todoTitleInput = document.getElementById('todo-title');
const todoDescriptionInput = document.getElementById('todo-description');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const loadingState = document.getElementById('loading-state');
const totalCountEl = document.getElementById('total-count');
const activeCountEl = document.getElementById('active-count');
const completedCountEl = document.getElementById('completed-count');
const filterButtons = document.querySelectorAll('.filter-btn');
const toast = document.getElementById('toast');

// ============================================
// API Functions
// ============================================

/**
 * Fetch all todos from the API
 */
async function fetchTodos() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/todos`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch todos');
        }
        
        const data = await response.json();
        todos = data.todos || [];
        renderTodos();
        updateStats();
        showLoading(false);
    } catch (error) {
        console.error('Error fetching todos:', error);
        showToast('Failed to load todos', 'error');
        showLoading(false);
    }
}

/**
 * Create a new todo
 */
async function createTodo(title, description) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title.trim(),
                description: description.trim()
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to create todo');
        }
        
        const data = await response.json();
        todos.push(data.todo);
        renderTodos();
        updateStats();
        showToast('Task added successfully!', 'success');
        
        // Reset form
        todoForm.reset();
    } catch (error) {
        console.error('Error creating todo:', error);
        showToast('Failed to add task', 'error');
    }
}

/**
 * Update a todo
 */
async function updateTodo(id, updates) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates)
        });
        
        if (!response.ok) {
            throw new Error('Failed to update todo');
        }
        
        const data = await response.json();
        const index = todos.findIndex(todo => todo.id === id);
        if (index !== -1) {
            todos[index] = data.todo;
        }
        renderTodos();
        updateStats();
        showToast('Task updated!', 'success');
    } catch (error) {
        console.error('Error updating todo:', error);
        showToast('Failed to update task', 'error');
    }
}

/**
 * Toggle todo completion status
 */
async function toggleTodo(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${id}/toggle`, {
            method: 'PATCH'
        });
        
        if (!response.ok) {
            throw new Error('Failed to toggle todo');
        }
        
        const data = await response.json();
        const index = todos.findIndex(todo => todo.id === id);
        if (index !== -1) {
            todos[index] = data.todo;
        }
        renderTodos();
        updateStats();
    } catch (error) {
        console.error('Error toggling todo:', error);
        showToast('Failed to update task', 'error');
    }
}

/**
 * Delete a todo
 */
async function deleteTodo(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete todo');
        }
        
        todos = todos.filter(todo => todo.id !== id);
        renderTodos();
        updateStats();
        showToast('Task deleted!', 'success');
    } catch (error) {
        console.error('Error deleting todo:', error);
        showToast('Failed to delete task', 'error');
    }
}

// ============================================
// UI Functions
// ============================================

/**
 * Render todos to the DOM
 */
function renderTodos() {
    // Filter todos based on current filter
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    }
    
    // Show empty state if no todos
    if (filteredTodos.length === 0) {
        todoList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    // Render todos
    todoList.innerHTML = filteredTodos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="handleToggle(${todo.id})"
            >
            <div class="todo-content">
                <div class="todo-title">${escapeHtml(todo.title)}</div>
                ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                <div class="todo-meta">
                    <span>Created: ${formatDate(todo.created_at)}</span>
                </div>
            </div>
            <div class="todo-actions">
                <button class="btn btn-danger" onclick="handleDelete(${todo.id})">
                    <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * Update statistics
 */
function updateStats() {
    const total = todos.length;
    const active = todos.filter(todo => !todo.completed).length;
    const completed = todos.filter(todo => todo.completed).length;
    
    totalCountEl.textContent = total;
    activeCountEl.textContent = active;
    completedCountEl.textContent = completed;
}

/**
 * Show/hide loading state
 */
function showLoading(show) {
    if (show) {
        loadingState.style.display = 'block';
        todoList.style.display = 'none';
        emptyState.style.display = 'none';
    } else {
        loadingState.style.display = 'none';
        todoList.style.display = 'flex';
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Format date for display
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString();
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// Event Handlers
// ============================================

/**
 * Handle form submission
 */
function handleSubmit(event) {
    event.preventDefault();
    
    const title = todoTitleInput.value.trim();
    const description = todoDescriptionInput.value.trim();
    
    if (!title) {
        showToast('Please enter a task title', 'error');
        return;
    }
    
    createTodo(title, description);
}

/**
 * Handle todo toggle
 */
function handleToggle(id) {
    toggleTodo(id);
}

/**
 * Handle todo deletion
 */
function handleDelete(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        deleteTodo(id);
    }
}

/**
 * Handle filter change
 */
function handleFilterChange(filter) {
    currentFilter = filter;
    
    // Update active filter button
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTodos();
}

// ============================================
// Event Listeners
// ============================================

// Form submission
todoForm.addEventListener('submit', handleSubmit);

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        handleFilterChange(btn.dataset.filter);
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus on input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        todoTitleInput.focus();
    }
});

// ============================================
// Initialization
// ============================================

/**
 * Initialize the application
 *
 * PURPOSE: Sets up the app when the page loads
 *
 * FLOW:
 * 1. Log initialization info (helpful for debugging)
 * 2. Fetch todos from the server
 * 3. Focus the title input (better UX - user can start typing immediately)
 *
 * WHY SEPARATE INIT FUNCTION:
 * - Keeps initialization logic organized
 * - Can be called at the right time (when DOM is ready)
 * - Easy to add more initialization steps
 *
 * CALLED BY:
 * The code below this function, which waits for the DOM to be ready
 */
function init() {
    // Log initialization (helpful for debugging)
    console.log('Todo App initialized');
    console.log('API Base URL:', API_BASE_URL);
    
    // Fetch initial todos from the server
    // This is async, but we don't await because:
    // - init() is not async (doesn't need to be)
    // - fetchTodos() handles its own loading states
    // - We want the app to be interactive while loading
    fetchTodos();
    
    // Focus on the title input for better UX
    // User can immediately start typing without clicking
    todoTitleInput.focus();
}

/*
 * APPLICATION STARTUP
 * ===================
 *
 * This code ensures init() runs at the right time:
 *
 * WHY CHECK document.readyState:
 * - If the script runs before DOM is ready, querySelector() would fail
 * - We need all DOM elements to exist before we can reference them
 *
 * TWO SCENARIOS:
 * 1. Script runs while page is still loading:
 *    - readyState is 'loading'
 *    - Wait for 'DOMContentLoaded' event
 *    - Then call init()
 *
 * 2. Script runs after page has loaded:
 *    - readyState is 'interactive' or 'complete'
 *    - DOM is already ready
 *    - Call init() immediately
 *
 * This pattern ensures init() always runs exactly once, at the right time.
 */
if (document.readyState === 'loading') {
    // DOM is still loading - wait for it
    document.addEventListener('DOMContentLoaded', init);
} else {
    // DOM is already ready - initialize now
    init();
}

// ============================================
// Export functions for inline event handlers
// ============================================

/*
 * EXPOSING FUNCTIONS TO GLOBAL SCOPE
 * ===================================
 *
 * WHY THIS IS NECESSARY:
 * In our HTML template (renderTodos function), we use inline event handlers:
 * - onclick="handleToggle(${todo.id})"
 * - onclick="handleDelete(${todo.id})"
 *
 * Inline event handlers run in the global scope (window object).
 * Our functions are defined in this file's scope, not globally accessible.
 *
 * SOLUTION:
 * Attach functions to the window object to make them globally accessible.
 *
 * ALTERNATIVE APPROACHES:
 * 1. Use addEventListener instead of inline handlers (more modern)
 * 2. Use event delegation (single listener on parent element)
 * 3. Use a framework like React (handles events differently)
 *
 * CURRENT APPROACH:
 * We use inline handlers for simplicity in this beginner-friendly app.
 * The window assignments make those handlers work.
 */
window.handleToggle = handleToggle;
window.handleDelete = handleDelete;

// Made with Bob
