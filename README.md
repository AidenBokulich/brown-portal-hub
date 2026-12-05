# Brown Portal Hub

A simple hub of Brown University links with a search bar that filters them as you type.

Built with TypeScript and [Vite](https://vite.dev).

## Getting started

You need [Node.js](https://nodejs.org) installed.

```sh
npm install      # install TypeScript and Vite (first time only)
npm run dev      # start the site at http://localhost:5173
```

The page reloads automatically when you save a file. Press `Ctrl+C` to stop the server.

## Other commands

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run typecheck` | Check the TypeScript for errors                      |
| `npm run build`     | Type-check and build the finished site into `dist/`  |
| `npm run preview`   | Serve the built `dist/` folder to check it           |

## Project layout

```
index.html      page structure
src/style.css   styling
src/main.ts     search filter logic
```

To add a link, copy a line inside the `<ul id="links">` list in `index.html` and change the address and name.
