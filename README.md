# 🥗 Healthy Kitchen

A simple, responsive web application that showcases healthy recipes for every meal of the day — breakfast, lunch, dinner, and snacks.

## Features

- **Recipe catalogue** — six nutritious recipes with full ingredients, step-by-step instructions, and nutritional data
- **Live search** — filter recipes by name, ingredient, or tag as you type
- **Category filter** — narrow results to a specific meal category (breakfast, lunch, dinner, snack)
- **Recipe detail modal** — click any recipe card to view its complete ingredients and instructions
- **Fully accessible** — semantic HTML, ARIA roles, keyboard navigation, and screen-reader live regions
- **Responsive design** — works seamlessly on mobile, tablet, and desktop

## Project Structure

```
healthy-kitchen/
├── index.html      # Main HTML page
├── styles.css      # Responsive stylesheet
├── app.js          # Search, filter, and modal logic
├── recipes.json    # Recipe data (ingredients, instructions, nutrition)
└── README.md
```

## Getting Started

No build step required — the project is pure HTML, CSS, and JavaScript.

1. Clone the repository:
   ```bash
   git clone https://github.com/nitinchaurey8/healthy-kitchen.git
   cd healthy-kitchen
   ```

2. Open `index.html` directly in your browser, **or** serve it with any static file server, for example:
   ```bash
   # Python 3
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## Recipes Included

| # | Name | Category | Calories |
|---|------|----------|----------|
| 1 | Avocado & Egg Breakfast Bowl | Breakfast | 320 kcal |
| 2 | Quinoa & Roasted Vegetable Salad | Lunch | 410 kcal |
| 3 | Baked Lemon Herb Salmon | Dinner | 380 kcal |
| 4 | Green Detox Smoothie | Snack | 180 kcal |
| 5 | Chickpea & Spinach Curry | Dinner | 360 kcal |
| 6 | Greek Yogurt Parfait | Breakfast | 290 kcal |

## Adding New Recipes

Edit `recipes.json` and add a new entry following the existing schema:

```json
{
  "id": 7,
  "name": "Recipe Name",
  "category": "lunch",
  "calories": 350,
  "prepTime": 20,
  "servings": 2,
  "tags": ["vegan", "gluten-free"],
  "ingredients": ["..."],
  "instructions": ["..."],
  "nutrition": {
    "protein": "15g",
    "carbs": "40g",
    "fat": "10g",
    "fiber": "6g"
  }
}
```

Valid categories: `breakfast`, `lunch`, `dinner`, `snack`.

## License

MIT
