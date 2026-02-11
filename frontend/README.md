# Todo App Frontend

A modern, responsive frontend for the todo application built with vanilla JavaScript, HTML5, and CSS3.

## Features

✅ **Clean, Modern Design**
- Beautiful gradient header
- Card-based layout
- Smooth animations and transitions
- Professional color scheme

✅ **Responsive Design**
- Mobile-first approach
- Works on all screen sizes
- Touch-friendly interface
- Optimized for tablets and phones

✅ **User-Friendly Interface**
- Input field for new todos
- Optional description field
- Real-time statistics (Total, Active, Completed)
- Filter buttons (All, Active, Completed)
- Complete and delete actions
- Toast notifications for feedback

✅ **Interactive Features**
- Checkbox to mark todos as complete
- Delete button with confirmation
- Empty state when no todos
- Loading state while fetching
- Keyboard shortcuts (Ctrl/Cmd + K to focus input)

✅ **API Integration**
- Full CRUD operations
- Error handling
- Automatic data refresh
- XSS protection

## File Structure

```
frontend/
├── index.html      # Main HTML structure
├── styles.css      # Responsive CSS styling
├── app.js          # JavaScript for API interactions
└── README.md       # This file
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Flask backend running on `http://localhost:5000`

### Running the Frontend

#### Option 1: Using Live Server (Recommended)

1. **Install Live Server extension in VS Code**
2. **Right-click on `index.html`**
3. **Select "Open with Live Server"**

#### Option 2: Using Python HTTP Server

```bash
cd frontend
python -m http.server 8000
```

Then open: `http://localhost:8000`

#### Option 3: Direct File Access

Simply open `index.html` in your browser:
```bash
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

**Note:** Some browsers may block API requests when opening files directly. Use Option 1 or 2 for best results.

## Configuration

### API Base URL

The API base URL is configured in `app.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

If your backend runs on a different port or domain, update this value.

## Usage Guide

### Adding a Todo

1. Type your task in the "What needs to be done?" field
2. (Optional) Add a description in the description field
3. Click "Add Task" or press Enter

### Completing a Todo

- Click the checkbox next to a todo to mark it as complete
- Click again to mark as incomplete

### Deleting a Todo

1. Click the "Delete" button on a todo
2. Confirm the deletion in the popup

### Filtering Todos

Use the filter buttons to view:
- **All**: Show all todos
- **Active**: Show only incomplete todos
- **Completed**: Show only completed todos

### Statistics

The stats section shows:
- **Total**: Total number of todos
- **Active**: Number of incomplete todos
- **Completed**: Number of completed todos

## Design Features

### Color Scheme

- **Primary Color**: Indigo (#4f46e5)
- **Success Color**: Green (#10b981)
- **Danger Color**: Red (#ef4444)
- **Background**: Gradient purple

### Typography

- Font Family: System fonts (San Francisco, Segoe UI, Roboto)
- Responsive font sizes
- Clear hierarchy

### Animations

- Slide-in animation for new todos
- Smooth transitions on hover
- Loading spinner
- Toast notifications

## Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: < 480px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Keyboard Shortcuts

- `Ctrl/Cmd + K`: Focus on input field
- `Enter`: Submit form
- `Escape`: Close confirmation dialogs

## API Integration

The frontend communicates with the Flask backend using the Fetch API:

### Endpoints Used

- `GET /api/todos` - Fetch all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/<id>` - Update todo
- `DELETE /api/todos/<id>` - Delete todo
- `PATCH /api/todos/<id>/toggle` - Toggle completion

### Error Handling

- Network errors show toast notifications
- Failed requests are logged to console
- User-friendly error messages

## Customization

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #4f46e5;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... more variables */
}
```

### Changing API URL

Edit the constant in `app.js`:

```javascript
const API_BASE_URL = 'http://your-api-url.com/api';
```

### Adding Features

The code is well-organized and commented:
- API functions in the "API Functions" section
- UI functions in the "UI Functions" section
- Event handlers in the "Event Handlers" section

## Performance

- Minimal dependencies (vanilla JavaScript)
- Optimized CSS with CSS variables
- Efficient DOM manipulation
- Lazy loading of images (if added)

## Security

- XSS protection with HTML escaping
- CORS handled by backend
- No sensitive data in frontend
- Input validation

## Troubleshooting

### Todos Not Loading

1. Check if backend is running: `http://localhost:5000/api/health`
2. Check browser console for errors
3. Verify API_BASE_URL in `app.js`
4. Check CORS settings in backend

### Styling Issues

1. Clear browser cache
2. Check if `styles.css` is loaded
3. Verify file paths in `index.html`

### API Errors

1. Check network tab in browser DevTools
2. Verify backend is running
3. Check backend logs for errors

## Development

### Making Changes

1. Edit HTML in `index.html`
2. Edit styles in `styles.css`
3. Edit JavaScript in `app.js`
4. Refresh browser to see changes

### Testing

1. Test on different screen sizes
2. Test all CRUD operations
3. Test error scenarios
4. Test with empty state
5. Test with many todos

## Deployment

### Static Hosting

Deploy to any static hosting service:

- **Netlify**: Drag and drop the `frontend` folder
- **Vercel**: Connect GitHub repo
- **GitHub Pages**: Push to `gh-pages` branch
- **AWS S3**: Upload files to S3 bucket

### Update API URL

Before deploying, update `API_BASE_URL` in `app.js` to your production backend URL.

## Future Enhancements

Potential features to add:

- [ ] Edit todo inline
- [ ] Drag and drop reordering
- [ ] Due dates
- [ ] Priority levels
- [ ] Categories/tags
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Bulk actions
- [ ] Export/import todos
- [ ] Offline support with Service Worker

## Credits

Built with ❤️ using vanilla JavaScript, HTML5, and CSS3.

## License

MIT License