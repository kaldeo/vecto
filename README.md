## Vecto

Simple task management app built with React + TypeScript. The UI is dark by design, data is stored in localStorage, and the codebase is organized around clear, reusable components.

## Features

- Lists (columns) with add, rename, move, and delete
- Cards with add, edit (modal), move inside a list, move across lists, and delete
- Local persistence via `localStorage`
- Clean, maintainable component structure

## Tech stack

- React
- TypeScript
- Vite

## Getting started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Notes

- Data is stored in the browser localStorage under the key `trello-like-board`.
- To reset all data, clear localStorage for this site in your browser.
