# Digital Recipe Collection

A React web app for saving, organizing and rediscovering your favorite recipes. Add your own dishes, search through your collection, view full recipe details, and edit or delete them anytime.

**Repository:** [github.com/Maheshgopi23/Digital-Recipe-Collection](https://github.com/Maheshgopi23/Digital-Recipe-Collection)

## Features

- **Home page** with a hero section and a stacked recipe image showcase
- **Recipe collection** displayed as responsive cards
- **Search** recipes by name (case-insensitive, live filtering)
- **Add recipe** form with validation:
  - Recipe name, image URL, ingredients and instructions
  - Category dropdown built from existing categories, with an "Others" option to create a new one
- **Recipe details page** showing the image, category, ingredients (bulleted list) and instructions (numbered steps)
- **Edit recipe** with the form pre-filled with the saved values
- **Delete recipe** with automatic redirect back to the collection
- **Global state** shared across pages using React Context
- **Warm, food-inspired theme** with a responsive layout and sticky header

## Tech Stack

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/) (`react-router-dom`)
- [Tailwind CSS](https://tailwindcss.com/) (utility classes)
- Plain CSS with CSS variables for the theme
- React Context API and hooks (`useState`, `useContext`, `useParams`, `useNavigate`)

## Color Theme

| Purpose | Color | Hex |
|---|---|---|
| Background / cream | Cream | `#FFF8F0` |
| Primary accent | Tomato | `#D9482B` |
| Secondary accent | Olive | `#6B8E4E` |
| Text | Charcoal | `#2E2A27` |
| Highlight | Saffron | `#E8A838` |
| Card background | Warm white | `#FFFDF8` |

## Routes

| Path | Page |
|---|---|
| `/` and `/home` | Home |
| `/recipes-collection` | All recipes with search |
| `/add-recipe` | Add a new recipe |
| `/recipe/:id` | Single recipe details |
| `/edit-recipe/:id` | Edit an existing recipe |

## Project Structure

```
src/
├── assets/                  # logo, background and recipe images
├── context/
│   └── RecipeContext.js     # React Context for recipes
├── components/
│   ├── Header/              # logo and navigation
│   ├── Home/                # landing page
│   ├── RecipeCollections/   # recipe list with search
│   ├── Recipes/             # single recipe card
│   ├── Recipe/              # recipe details page
│   ├── AddRecipe/           # add recipe form
│   └── EditRecipe/          # edit recipe form
├── App.jsx                  # routes and recipe state
├── index.css                # global styles and theme variables
└── main.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Installation

```bash
# clone the repository
git clone https://github.com/Maheshgopi23/Digital-Recipe-Collection.git

# move into the project folder
cd Digital-Recipe-Collection

# install dependencies
npm install

# start the development server
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

## How It Works

- Recipes are stored in state inside `App.jsx` and shared through `RecipeContext`, along with the `addRecipe`, `updateRecipe` and `deleteRecipe` functions.
- Each recipe has this shape:

```js
{
  id: 1,
  recipeName: "Paneer Butter Masala",
  category: "Veg",
  imgUrl: "https://example.com/image.jpg",
  ingredients: ["Paneer", "Tomato", "Butter"],
  instructions: ["Heat butter", "Add tomato puree", "Add paneer"]
}
```

- In the forms, ingredients are entered separated by commas and instructions one step per line. They are split, trimmed and stored as arrays.
- The details and edit pages read the recipe `id` from the URL with `useParams` and look the recipe up in context.

## Known Limitations

- Recipes are kept in memory only, so they reset when the page is refreshed.

## Future Improvements

- Persist recipes with `localStorage` or a backend database
- Filter recipes by category
- Mark recipes as favorites and add ratings
- Image upload instead of image URLs
- Dark mode
- User accounts

## Author

**Mahesh Gopi** – [@Maheshgopi23](https://github.com/Maheshgopi23)