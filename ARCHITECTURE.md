# Vibe Coding Workshop - Technical Architecture

## System Overview
The Vibe Coding Workshop app is a single-page application (SPA) built with vanilla HTML, CSS, and JavaScript. It uses a simple page-based navigation system without external dependencies.

## File Structure
```
/vibes/
├── index.html          # Main HTML structure and content
├── styles.css          # All styling and visual design
├── script.js           # Navigation logic and interactions
├── SPEC.md            # User requirements and functionality
├── ARCHITECTURE.md    # This technical documentation
├── BACKGROUND.md      # Workshop context and goals
├── TASKS.md           # Implementation tasks and requirements
├── STYLE_GUIDE.md     # Design system and visual guidelines
└── assets/            # Image assets (clouds, backgrounds, etc.)
```

## Core Components

### HTML Structure (`index.html`)
- **Sky Background**: Animated sky with sun and floating clouds at different layers
- **Container**: Main wrapper with flexbox layout
- **Pages**: Four distinct page sections with show/hide functionality
  - Welcome Page: Simple title screen with "VIBES" branding
  - Intro Page: Educational content about programming abstractions with mindset box
  - Project Page 1: Simple games project with key ideas and interactive widgets
  - Project Page 2: Complex apps project with advanced concepts
- **Navigation**: Bottom navigation bar with buttons and indicators
- **Modal Component**: Popup overlay for widget content display
- **Project Layout**: Two-column grid with left container (key ideas + widgets) and right task pane

### Styling System (`styles.css`)
- **CSS Variables**: Retro beach color palette with sunset oranges, burnt siennas, ocean teals, and peach glow
- **Typography System**: Bebas Neue for headlines, Work Sans for body/accent text
- **Design Elements**: Thick borders (4px), rounded corners (12-15px), comic-style shadows
- **Sky Background**: Gradient sky with animated sun and multi-layer cloud system
- **Cloud Animation**: 4 layers of clouds with perspective scaling and parallax movement
- **Modal System**: Scrollable overlay with vintage poster styling
- **Widget Cards**: Interactive cards with hover effects and ocean teal/sage green colors
- **Mindset Box**: Peach-colored callout box with rotated styling
- **Responsive Design**: Mobile-friendly breakpoints at 768px with simplified layouts

### JavaScript Logic (`script.js`)
- **State Management**: Simple global state for current page tracking (0-based index)
- **Event Handling**: Click, keyboard, and modal interaction listeners
- **Navigation Functions**: Page switching with Previous/Next and direct navigation
- **Modal System**: Dynamic content loading for widget interactions
- **Widget Content**: Structured content objects for educational materials
- **Keyboard Shortcuts**: Arrow keys, Space, Home, End for navigation
- **Utility Functions**: Helper methods for page and UI state management

## Key Functions

### Navigation System
```javascript
// Core navigation functions
goToPage(pageIndex)     // Navigate to specific page
nextPage()              // Move to next page
previousPage()          // Move to previous page
updateNavigationState() // Update button states
updatePageIndicators()  // Update visual indicators
```

### Modal System
```javascript
openModal(widgetId)     // Open modal with specific widget content
closeModal()            // Close the active modal
// Modal content dynamically loaded from widgetContent object
```

### Event Handlers
```javascript
initializeApp()              // Initialize on DOM load
handleKeyboardNavigation()   // Keyboard shortcuts (arrows, space, home, end)
// Click handlers for buttons, indicators, and widgets
// Outside click detection for modal closing
```

### State Management
```javascript
// Global state variables
currentPage = 0        // Current page index (0-based)
totalPages = 4         // Total number of pages
```

## Design Patterns

### Page Visibility
- Uses CSS classes (`active`) to show/hide pages
- Only one page visible at a time
- Smooth fade transitions between pages
- Static sky background persists across all pages

### Modal System
- Overlay with scrollable content for long text
- Dynamic content injection based on widget ID
- Click-outside-to-close pattern
- Structured content with HTML formatting support

### Project Layout Pattern
- Two-column grid layout (60/40 split)
- Left container with stacked panes (key ideas + widgets)
- Right task pane for project instructions
- Consistent styling across both project pages

### Event-Driven Architecture
- DOM event listeners for user interactions
- Centralized event handling in JavaScript
- Keyboard accessibility built-in
- Modal interactions handled separately

### Responsive Design
- Mobile-first CSS approach with retro aesthetic maintained
- Breakpoint at 768px for mobile devices
- Simplified layouts on smaller screens
- Cloud animations hidden on mobile for performance
- Adjusted font sizes and spacing for mobile

## Browser Compatibility
- **Modern Browsers**: Chrome, Firefox, Safari, Edge (ES6+ support)
- **CSS Features**: Flexbox, Grid, CSS Variables, Transitions
- **JavaScript**: ES6 features (arrow functions, const/let, template literals)

## Performance Considerations
- **No External Dependencies**: Faster loading, no CDN dependencies
- **Minimal JavaScript**: Lightweight interaction logic
- **Optimized CSS**: Efficient selectors and minimal repaints
- **Static Assets**: All files can be cached by browser

## Deployment
- **GitHub Pages Ready**: Static files only, no build process required
- **Local Development**: Open `index.html` directly in browser
- **No Server Required**: Fully client-side application

## Content Structure

### Page Content
1. **Welcome Page**: Simple branding with "VIBES" title
2. **Intro Page**:
   - Programming abstractions explanation
   - Mindset box with focus guidance
3. **Project Page 1 - Simple Games**:
   - Key Ideas: Basic LLM interaction steps
   - Widget 1: Languages overview (HTML, CSS, JS, Python)
   - Widget 2: "It's hard to break things" encouragement
   - Task: Create simple games like Tetris or Breakout
4. **Project Page 2 - Complex Apps**:
   - Key Tasks: Complex prompts, debug loop, complex programs
   - Widget 1: Effective Prompting strategies
   - Widget 2: Debug/Development Loop with 3 levels
   - Task: Create custom games or applications

## Extensibility Points
- **New Pages**: Add page div and update `totalPages` constant
- **New Widgets**: Add to HTML and extend widgetContent object
- **Enhanced Styling**: Modify CSS variables for theme changes
- **Additional Interactions**: Extend JavaScript event handlers
- **Content Updates**: Modify HTML content without affecting functionality
- **Modal Content**: Add new widget definitions to widgetContent object

## Security Considerations
- **No User Input**: Static content reduces XSS risks
- **No External Requests**: No CORS or API security concerns
- **Client-Side Only**: No server-side vulnerabilities

## Testing Strategy
- **Manual Testing**: Cross-browser compatibility testing
- **Responsive Testing**: Multiple screen sizes and orientations
- **Keyboard Testing**: Full keyboard navigation verification
- **Performance Testing**: Load time and animation smoothness
