# React Introduction

React Introduction is a beginner-friendly React project built with Vite. It demonstrates how to create reusable components, pass data with props, and render multiple UI blocks from a simple array of item data.

## Project Overview

This project displays a small list of items with their related dates. The application is organized around two reusable components:

- `Item` renders the item name.
- `ItemDate` renders the day, month, and year for each item.

The main `App.jsx` file stores the sample data in an array of objects and passes each value into the components using props. This makes the project useful for practicing React component structure, JSX, props, and basic data rendering.

## Features

- Vite-powered React setup
- Reusable component-based structure
- Props-based data passing
- Item list rendered from sample response data
- Separate CSS files for component styling
- Simple project layout suitable for React practice

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- ESLint

## Folder Structure

```text
demo-shop/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Item.jsx
│   │   ├── Item.css
│   │   ├── ItemDate.jsx
│   │   └── ItemDate.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## What I Learned

- How to create React functional components
- How to pass values from parent components to child components using props
- How to organize components and CSS files
- How to render repeated data from an array
- How to run and build a Vite React project

## Project Status

The project has been organized and uploaded as a React practice project. It is ready for review, learning reference, and future improvements.
