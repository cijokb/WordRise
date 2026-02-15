# WordRise

**WordRise** is a daily vocabulary building application designed to help users learn new words systematically. Originally focused on the Oxford 3000 list, it has evolved to support multiple word sources to enhance your English proficiency.

![WordRise App](docs/images/app_mockup_main_1770974961596.png "WordRise Application Interface")

## Features

- **Daily Word**: Learn a new word every day, curated to your selected proficiency level.
- **CEFR Levels**: Choose from A1 (Beginner) to B2 (Upper Intermediate) levels to match your learning pace.
- **Oxford 3000 Integration**: Utilizes the Oxford 3000 list, a collection of the most important words to know in English.
- **Progress Tracking**: (Planned) Track your daily streaks and learned words.
- **Dark Mode**: Toggle between light and dark themes for comfortable reading.
- **PWA Support**: Install the app on your device for offline access and a native-like experience.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/cijokb/WordRise.git
   cd WordRise
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## Building for Production

To build the application for production:

```bash
npm run build
```

This will generate the production-ready files in the `dist` directory.

## Technology Stack

- **React**: UI library for building the interface.
- **TypeScript**: Static typing for better code quality and developer experience.
- **Vite**: Fast build tool and development server.
- **PWA**: Progressive Web App capabilities for offline support and installation.

## License

This project is licensed under the MIT License.
