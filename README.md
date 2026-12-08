# Wikipedia Search Web Application

## Quick start

No package install or build step is required. From the repository root, run `python -m http.server 8000` (use `py -m http.server 8000` on Windows if needed), then open `http://localhost:8000/` and search for a term such as “Hyderabad”.

You need an internet connection for live Wikipedia results and the CDN-hosted styles.


A modern, responsive web application that allows users to search Wikipedia articles instantly using JavaScript and the Wikipedia REST API. Built with vanilla JavaScript, Bootstrap 5, and custom CSS for a clean, user-friendly experience.

## 🚀 Features

### Currently Implemented
- **⚡ Instant Search**: Real-time search with debouncing to prevent excessive API calls
- **📱 Responsive Design**: Mobile-first design that works perfectly on all devices
- **🔍 Smart Results**: Displays article titles, descriptions, summaries, and metadata
- **🖱️ Interactive UI**: Hover effects, smooth animations, and loading states
- **📊 Rich Information**: Shows word count, last updated date, and article statistics
- **🔗 Direct Links**: Click-through links to full Wikipedia articles
- **💾 Caching**: Intelligent caching system to improve performance
- **⌨️ Keyboard Shortcuts**: Ctrl/Cmd+K to focus search, Escape to clear
- **🎨 Modern Interface**: Clean, professional design with Font Awesome icons
- **🔄 Loading States**: Visual feedback during search operations
- **❌ Error Handling**: Graceful error handling with user-friendly messages

### Key Functional Features
- Search input field with auto-complete suggestions
- Dynamic content display without page reloads
- Clickable result links to full Wikipedia articles
- Loading indicators and error states
- Responsive grid layout for search results
- Mobile-optimized navigation and interactions

## 📁 Project Structure

```
/
├── index.html          # Main HTML file with semantic structure
├── css/
│   └── style.css       # Custom CSS with responsive design
├── js/
│   └── app.js          # Main JavaScript application logic
└── README.md           # Project documentation
```

## 🛠️ Technical Implementation

### APIs Used
- **Wikipedia REST API**: `https://en.wikipedia.org/api/rest_v1/page/summary/{title}`
- **Wikipedia Search API**: `https://en.wikipedia.org/w/api.php`

### Core Technologies
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript ES6+**: Vanilla JavaScript with modern features (async/await, classes, modules)
- **Bootstrap 5**: Responsive framework for layout and components
- **Font Awesome**: Professional icons for enhanced UI

### JavaScript Architecture
- **Class-based Design**: `WikipediaSearch` class encapsulates all functionality
- **Event-driven**: Handles form submission, input changes, and keyboard shortcuts
- **Async/Await**: Modern promise handling for API calls
- **Error Handling**: Comprehensive try-catch blocks with user feedback
- **Performance**: Debouncing, caching, and efficient DOM manipulation

## 🔧 Usage

### Basic Usage
1. Open `index.html` in a web browser
2. Type a search term in the search box (e.g., "JavaScript", "Albert Einstein")
3. Press Enter or click the Search button
4. Browse results and click titles to read full articles on Wikipedia

### Advanced Features
- **Keyboard Shortcuts**: Press `Ctrl+K` (or `Cmd+K` on Mac) to focus the search box
- **Clear Search**: Press `Escape` when the search box is focused to clear and return to welcome screen
- **Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## 🌐 API Integration

### Wikipedia REST API
The application uses Wikipedia's public REST API to fetch article summaries:

```javascript
// Example API call
const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
const response = await fetch(summaryUrl);
const data = await response.json();
```

### Search API
For searching articles, the application uses the Wikipedia OpenSearch API:

```javascript
// Search parameters
const params = {
    action: 'query',
    format: 'json',
    list: 'search',
    srsearch: query,
    srlimit: '10',
    origin: '*'
};
```

## 📱 Responsive Design

### Mobile Features
- Touch-friendly interface with larger touch targets
- Optimized input fields for mobile keyboards
- Responsive grid layout that adapts to screen size
- Mobile-first CSS approach with progressive enhancement

### Desktop Features
- Hover effects and advanced interactions
- Keyboard navigation support
- Multi-column result layout for larger screens
- Enhanced typography and spacing

## 🎨 Design System

### Color Palette
- **Primary**: Bootstrap Blue (`#0d6efd`)
- **Secondary**: Gray (`#6c757d`)
- **Background**: Light Gray (`#f8f9fa`)
- **Text**: Dark (`#212529`)

### Typography
- **Font Family**: Inter (Google Fonts) with system font fallbacks
- **Hierarchy**: Clear heading structure with appropriate font weights
- **Readability**: Optimized line heights and spacing for all screen sizes

## 🔧 Development Features

### Code Quality
- **ES6+ JavaScript**: Modern syntax with classes, arrow functions, and async/await
- **Modular Design**: Separated concerns with clear class structure
- **Error Handling**: Comprehensive error handling with user feedback
- **Performance**: Debouncing, caching, and efficient API usage

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)
- Progressive enhancement for older browsers

## 🚀 Deployment

To deploy this Wikipedia search application:

1. **Static Hosting**: Upload all files to any static web hosting service
2. **CDN**: All external dependencies are loaded from CDNs (Bootstrap, Font Awesome, Google Fonts)
3. **No Server Required**: Pure client-side application with no backend dependencies

### Recommended Hosting Platforms
- GitHub Pages
- Netlify
- Vercel
- AWS S3 Static Website Hosting
- Any web server with static file serving

## 🔜 Potential Enhancements

### Features Not Yet Implemented
- **Search History**: Local storage of previous searches
- **Favorites**: Ability to bookmark interesting articles
- **Dark Mode**: Toggle between light and dark themes
- **Language Support**: Multi-language Wikipedia search
- **Advanced Filters**: Filter by article type, length, or date
- **Offline Mode**: Service worker for basic offline functionality
- **Export**: Export search results to PDF or text
- **Social Sharing**: Share interesting articles on social media

### Recommended Next Steps
1. **Add Search History**: Implement localStorage to save and display recent searches
2. **Implement Dark Mode**: Add theme toggle with CSS custom properties
3. **Add Language Support**: Allow users to search different language Wikipedia sites
4. **Performance Optimization**: Implement virtual scrolling for large result sets
5. **Accessibility Enhancement**: Add ARIA labels and keyboard navigation improvements
6. **Advanced Search**: Add filters for article type, length, and publication date

## 🔗 Public URLs

### Main Application
- **Production URL**: *Deploy using the Publish tab to get live URL*
- **GitHub Repository**: *Link to repository if hosted on GitHub*

### API Endpoints Used
- **Wikipedia REST API**: `https://en.wikipedia.org/api/rest_v1/`
- **Wikipedia Search API**: `https://en.wikipedia.org/w/api.php`
- **External Resources**:
  - Bootstrap CSS: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css`
  - Font Awesome: `https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css`
  - Google Fonts: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap`

## 📊 Data Models

### Search Result Structure
```javascript
{
    title: "Article Title",
    description: "Brief description",
    extract: "Article summary/abstract",
    pageUrl: "https://en.wikipedia.org/wiki/...",
    thumbnail: { source: "image_url", width: 100, height: 100 },
    timestamp: "2023-01-01T00:00:00Z",
    wordcount: 1500,
    size: 50000
}
```

### Application State
- **Current Query**: Active search term
- **Search Cache**: Map of cached results for performance
- **UI State**: Loading, error, results, or welcome state

## 🎯 Project Goals

### Primary Objectives
- ✅ Create a fast, responsive Wikipedia search interface
- ✅ Demonstrate modern JavaScript and API integration
- ✅ Provide excellent user experience across all devices
- ✅ Implement clean, maintainable code architecture

### Success Metrics
- Fast search response times (< 2 seconds)
- Mobile-friendly responsive design
- Intuitive user interface
- Comprehensive error handling
- Clean, documented codebase

## 📝 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests to improve the application.

---

**Built with ❤️ using vanilla JavaScript, Bootstrap, and the Wikipedia API**
