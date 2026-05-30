const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const pagesDir = path.join(__dirname, 'public', 'pages');

// Middleware to serve static files
app.use('/static', express.static(path.join(__dirname, 'public')));

// Route to serve each html page
app.get('/:page', (req, res) => {
  const pageFile = path.join(pagesDir, `${req.params.page}.html`);
  if (fs.existsSync(pageFile)) {
    res.sendFile(pageFile);
  } else {
    res.status(404).send('Page not found');
  }
});

// Home page: list all pages dynamically
app.get('/', (req, res) => {
  const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'));
  const pageLinks = files.map(file => {
    const name = file.replace(/\.html$/i, '');
    // pretty title
    const title = name.replace(/-/g, ' ').replace(/_/g, ' ');
    
    // CSS-heavy, visually attractive card styling
    return `
      <a href="/${name}" class="group relative bg-white/80 backdrop-blur-lg shadow-lg rounded-2xl p-6 border border-white/50 flex items-center justify-between hover:-translate-y-2 hover:shadow-2xl hover:border-indigo-200 transition-all duration-300 ease-out overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <span class="text-xl font-bold text-gray-700 capitalize z-10 relative group-hover:text-indigo-600 transition-colors duration-300">${title}</span>
        <svg class="w-6 h-6 text-indigo-400 transform group-hover:translate-x-1 group-hover:text-indigo-600 transition-all duration-300 z-10 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
        </svg>
      </a>`;
  }).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hub Dashboard</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
  </style>
</head>
<body class="bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 min-h-screen relative overflow-x-hidden selection:bg-indigo-200 selection:text-indigo-900">
  
  <div class="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
    <div class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 blur-[100px]"></div>
    <div class="absolute top-[30%] -right-[10%] w-[50%] h-[50%] rounded-full bg-purple-400/20 blur-[100px]"></div>
    <div class="absolute -bottom-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-blue-400/20 blur-[100px]"></div>
  </div>

  <div class="max-w-6xl mx-auto px-6 py-16 sm:py-24 flex flex-col min-h-screen">
    <header class="text-center mb-16">
      <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4 pb-2">
        Hub Dashboard
      </h1>
      <p class="text-lg sm:text-xl text-gray-500 font-medium">
        Select a destination to explore
      </p>
    </header>

    <main class="w-full grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-content-center flex-grow">
      ${pageLinks}
    </main>
  </div>
</body>
</html>`;
  
  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});