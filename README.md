# Flashcard App

A simple, modern flashcard app built with **React** and plain **CSS**. Your cards are saved in the browser with **LocalStorage**, so they are still there when you come back.

## Features

- Add new flashcards (question and answer)
- View all flashcards in a list
- Flip cards with a smooth 3D animation (click the card, or press Enter / Space)
- Next and Previous buttons (they loop around at the start and end)
- Delete flashcards
- Total number of flashcards shown at the top
- Cards saved in LocalStorage
- Responsive purple and white design

## Getting Started

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
# 1. Install the dependencies
npm install

# 2. Start the app
npm run dev
```

Open the link shown in your terminal (usually http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
flashcard-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                 # Starts React
    ├── App.jsx                  # Main logic: cards, current view, add and delete
    ├── App.css                  # All the styling and the flip animation
    ├── components/
    │   ├── Header.jsx           # Title and total number of cards
    │   ├── Navigation.jsx       # Study / Add Card / All Cards tabs
    │   ├── Study.jsx            # One card at a time with Previous, Next, Delete
    │   ├── FlashCard.jsx        # The flip card
    │   ├── CardForm.jsx         # Form for adding a card
    │   └── CardList.jsx         # List of all cards
    ├── hooks/
    │   └── useLocalStorage.js   # Saves and loads data from LocalStorage
    └── data/
        └── sampleCards.js       # Three example cards for the first visit
```

## How It Works (in short)

1. `App.jsx` keeps the list of cards with the `useLocalStorage` hook. It works like `useState`, but also saves every change in the browser.
2. The tabs at the top switch between the Study, Add Card, and All Cards views.
3. The flip animation is pure CSS: clicking a card adds the class `flipped`, which rotates the card 180 degrees in 3D.
4. Deleting a card removes it from the list. LocalStorage is updated automatically.

## Tips

- To start fresh, delete the `flashcards` entry in your browser's LocalStorage (Developer Tools > Application > Local Storage) and refresh.
- Colors are variables at the top of `src/App.css`, so the theme is easy to change.
