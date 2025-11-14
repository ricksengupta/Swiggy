
====================
Beginner-friendly summary of recent changes
====================

1) Showing the restaurant menu by category
Earlier code:
  - The menu was not shown on the restaurant page, or only a simple placeholder appeared.
  - You could not see the food items grouped by category (like "Recommended", "Breads", etc.).

What I changed:
  - In `src/components/RestaurantCategory.js`, I wrote code to loop through the restaurant's menu data (from mockData.js).
  - For each category, it shows the category name and then lists all the items in that category.
  - Each item shows its name, description, price, image, and if it's veg or a bestseller.
  - I made a small `MenuItem` component inside the same file to keep the code organized.

Why:
  - This makes the restaurant page look like Swiggy/Zomato, where you see food grouped by type.
  - It's easier for users to find what they want.

2) Added better styles for the menu and items
Earlier code:
  - Menu items and categories had little or no styling, so everything looked plain and hard to read.

What I changed:
  - In `index.css`, I added styles for the menu layout, categories, and items.
  - Now, each menu item looks like a card with an image, name, price, and an "Add" button.
  - Veg/non-veg is shown as a colored dot, and bestseller items have a badge.
  - The layout is responsive (works on mobile too).

Why:
  - Good styling makes the app easier to use and more professional.
  - Users can quickly spot veg/non-veg and bestseller items.

3) Promoted label on restaurant cards
Earlier code:
  - The "Promoted" label was just text, not styled or positioned over the restaurant image.

What I changed:
  - In `src/components/RestaurantCard.js` and `index.css`, I added a wrapper and styled the label so it appears as a ribbon over the top-left of the restaurant image.
  - The label has a small triangle and shadow, just like Swiggy.

Why:
  - This helps users see which restaurants are promoted, making the UI look more like real food apps.

How to see the changes:
1. Run your app with:
	npm start
2. Go to a restaurant page (like /restaurant/r1001)
3. You will see:
	- The menu grouped by category, with styled items and Add buttons
	- Promoted label over the restaurant image

If you want to add cart functionality (so Add buttons actually add items to a cart), let me know!

====================

