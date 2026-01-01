// This is the entry point of our React app

// Import React library
import React from 'react';
// Import ReactDOM to render to the webpage
import ReactDOM from 'react-dom/client';

// Create a simple component
function App() {
  return (
    <div>
      <h1>M Computer Services</h1>
      <p>Professional IT Solutions in Ethiopia</p>
    </div>
  );
}

// Get the root element from index.html
const rootElement = document.getElementById('root');
// Create a React root
const root = ReactDOM.createRoot(rootElement);
// Render our App component into the root
root.render(<App />);