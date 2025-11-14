# Haikus for Codespaces

A simple Node.js/Express web application that displays beautiful haikus paired with whimsical Octocat illustrations. This project serves as a template for demoing GitHub Codespaces and is based on the [Azure Node.js sample](https://github.com/Azure-Samples/nodejs-docs-hello-world).

## Features

- Simple Express.js web server
- EJS templating engine
- Security headers via Helmet.js
- Responsive design with mobile support
- Static asset serving
- Error handling middleware

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (comes with Node.js)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd better-world
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode

Run the application with auto-restart on file changes:

```bash
npm run dev
```

### Production Mode

Start the application:

```bash
npm start
```

The server will start on port 3000 by default (or the port specified in the `PORT` environment variable).

Visit `http://localhost:3000` in your browser to see the application.

## Environment Variables

- `PORT` - The port number for the server (default: 3000)

## Project Structure

```
better-world/
├── index.js           # Main application entry point
├── haikus.json        # Haiku data
├── package.json       # Project dependencies and scripts
├── views/
│   └── index.ejs      # Main template
├── public/
│   ├── css/
│   │   └── main.css   # Stylesheets
│   └── images/        # Static images
├── gulpfile.js        # Gulp build tasks
├── process.json       # PM2 configuration
└── web.config         # IIS configuration

```

## Development

### Image Optimization

To optimize images in the `raw_images/` directory:

```bash
npx gulp
```

### Deployment

This application can be deployed to:
- Azure App Service
- Any Node.js hosting platform
- IIS (using iisnode)
- PM2 process manager

For PM2 deployment:
```bash
pm2 start process.json
```

## Security

This application includes:
- Helmet.js for security headers
- Content Security Policy (CSP)
- Input escaping via EJS
- 404 and 500 error handlers

## License

MIT License - see LICENSE file for details

## Author

Microsoft
