# Add Items to List

A React app for typing items, adding them to a list, and removing them again.

**Live demo:** https://xaddtolist-psi.vercel.app

## Features

- Add an item with the **Add** button or the Enter key. The input is cleared, ready for the next one.
- **Remove** deletes only the item next to it, even if another item has the same text.
- Blank items can't be added.
- Works on phones and can be used with only a keyboard.

The list is kept in memory, so refreshing the page clears it.

## Built with

- React 18 (function component with hooks)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xaddtolist.git
cd xaddtolist
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

All the logic is in `src/App.js`, and the styles are in `src/App.css`.

- The typed text and the list of items are kept in state with `useState`.
- The input and button are in a `<form>`, so a click on Add and the Enter key both run the same submit handler.
- Each item gets its own id, which React uses as the key and Remove uses to find the right item.
