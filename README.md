# Persona Builder

A modern React application for building user personas with live preview. Built with React, Vite, and styled to match a professional Figma design template.

## Features

- 🎨 **Dark Theme Design** - Matches Figma design with professional styling
- ⚡ **Live Preview** - Real-time updates as you type
- 📝 **Comprehensive Form Fields** - Name, Age, Occupation, Bio, Goals, Frustrations, and Image URL
- 🎯 **Bullet Point Support** - Enter multiple goals and frustrations (one per line)
- 📱 **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- 🖼️ **Image Support** - Add persona images with automatic fallback

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Vii88124/Persona_Builder.git
cd Persona_Builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── PersonaForm.jsx      # Form component for input
│   │   ├── PersonaCard.jsx      # Preview card component
│   │   └── *.css                # Component styles
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # App styles
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
└── package.json                 # Dependencies
```

## Usage

1. Fill out the form on the left with persona details
2. Watch the preview card on the right update in real-time
3. For Goals and Frustrations, enter each item on a new line to create bullet points
4. Add an image URL to display a persona photo

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **Manrope Font** - Typography

## Design

The app follows a dark theme design with:
- Background: `#252525`
- Cards: `#1e1a1a`
- Text: `#ece7f6`, `#eaebf6`
- Section Headers: `#9f9f9f`

## License

ISC

## Author

Vii88124

