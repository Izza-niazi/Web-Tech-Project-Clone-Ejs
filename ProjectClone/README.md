# Library Express Application

Express.js application converted from HTML/CSS static site.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

3. Visit http://localhost:3000

## Structure

- `app.js` - Express server configuration
- `views/` - EJS templates
  - `index.ejs` - Home page
  - `contact.ejs` - Contact page
  - `partials/` - Reusable components
    - `header.ejs` - Header/sidebar navigation
    - `footer.ejs` - Footer component
- `public/` - Static assets (CSS, images)
  - `styles.css` - Main stylesheet
  - `contact.css` - Contact page styles
  - `assets/` - Images and other assets

## Routes

- `GET /` - Home page
- `GET /contact` - Contact page

