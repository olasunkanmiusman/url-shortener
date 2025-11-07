```markdown
# URL Shortener - Fullstack Next.js Project

A simple and modern URL shortening application built with **Next.js** and **TailwindCSS**, featuring both frontend and backend in a single project. Enter a long URL and get a shortened link instantly.

## Features

- Shorten URLs quickly and easily
- Copy the generated short URL
- Responsive and mobile-friendly design
- Built with **Next.js** (Frontend & API routes)
- Styled with **TailwindCSS**

## Project Structure

```

/pages          - Next.js pages
/pages/api      - API routes for URL shortening
/components    - Reusable React components
/public        - Static assets
/styles        - TailwindCSS and global styles

````

## Getting Started

### Prerequisites

- Node.js (>= 18.x recommended)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/olasunkanmiusman/url-shortener.git
cd url-shortener
````

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Start the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to:

```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

This will build your Next.js project and run it in production mode.

## API

* **POST `/api`**
  Request Body: `{ "url": "https://example.com" }`
  Response: `{ "result": { "shortUrl": "http://localhost:3000/abc123" } }`

* Access the short URL: `http://localhost:3000/<shortCode>`

## Tech Stack

* **Next.js** - React framework for frontend and backend (API routes)
* **TailwindCSS** - Utility-first CSS framework
* **React** - For frontend UI components

## License

This project is licensed under the MIT License.

