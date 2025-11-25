# Advice Generator App

A modern, responsive web application that generates random advice quotes using the [Advice Slip API](https://api.adviceslip.com/). Built with vanilla JavaScript, HTML5, and CSS3.

## [Design (Figma)](https://www.figma.com/file/1UNF9WybiBPxb0Il0Leq7C/advice-generator-app?node-id=0%3A48&t=kbN45iFXW7VeT1SV-0)

![Desktop Preview](./design/desktop-preview.jpg)

## Features

- 🎲 **Random Advice Generation** - Get inspiring advice quotes with a single click
- 💾 **Local Storage** - Remembers your last advice after page refresh
- 🎨 **Smooth Animations** - Beautiful fade-in/fade-out transitions
- 📱 **Fully Responsive** - Works seamlessly on mobile and desktop devices
- ⚡ **Performance Optimized** - API response caching and request throttling
- ♿ **Accessible** - Full keyboard navigation and ARIA attributes support
- 🔄 **Error Handling** - Graceful error handling with retry mechanism
- 🎯 **Smart Caching** - Prevents duplicate advice display

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, animations, and responsive design
- **Vanilla JavaScript (ES6+)** - Modern JavaScript features
- **Advice Slip API** - External API for advice quotes

## API

This application uses the [Advice Slip API](https://api.adviceslip.com/) to fetch random advice quotes.

### API Endpoint

- **Base URL**: `https://api.adviceslip.com/advice`
- **Method**: GET
- **Response Format**: JSON

### API Response Example

```json
{
  "slip": {
    "id": 117,
    "advice": "It is easy to sit up and take notice, what's difficult is getting up and taking action."
  }
}
```

The API provides random advice quotes with unique IDs. Each request returns a new piece of advice, and the application caches the last 10 advice IDs to prevent duplicate displays.

## Key Features Explained

### Loading States

- Visual spinner indicator during API requests
- Loading animation on advice text
- Disabled button state during requests

### Error Handling

- Styled error messages with warning icons
- Retry button for failed requests
- Rate limiting detection and user-friendly messages

### Performance

- Request throttling (2 seconds minimum between calls)
- API response caching (last 10 advice IDs)
- Preconnect to API for faster requests

### User Experience

- Smooth animations when advice changes
- Keyboard navigation support (Enter/Space keys)
- Focus states for accessibility
- Hover effects and transitions

## Project Structure

```
Advice-generator-app/
├── design/
│   └── desktop-preview.jpg
├── images/
│   ├── favicon-32x32.png
│   ├── icon-dice.svg
│   ├── pattern-divider-desktop.svg
│   └── pattern-divider-mobile.svg
├── styles/
│   ├── reset.css
│   └── styles.css
├── index.html
├── index.js
└── README.md
```

## Getting Started

1. Clone the repository or download the project files
2. Open `index.html` in a modern web browser
3. Click the dice button to generate random advice

No build process or dependencies required - it's ready to use!

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Author

**Tamara Tava**

- LinkedIn: [Tamara Tava](https://www.linkedin.com/in/tamara-tava/)

## License

This project is open source and available for personal and commercial use.
