# Menu Update Guide

This guide shows you how to update the menu data with items from https://www.odessaresto.ee/menyu

## Option 1: Automatic Extraction (5 minutes)

### Step 1: Open the Menu Page

Visit [https://www.odessaresto.ee/menyu](https://www.odessaresto.ee/menyu) in your browser.

### Step 2: Open Developer Console

- **Chrome/Edge:** Press `F12` or `Ctrl+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
- **Firefox:** Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)
- **Safari:** Enable Developer menu in Preferences, then press `Cmd+Option+C`

### Step 3: Run the Extraction Script

1. Open the file `scripts/menu-extractor.js` in a text editor
2. Copy the ENTIRE script (Ctrl+A, Ctrl+C)
3. Paste it into the browser console
4. Press Enter

### Step 4: Copy the Output

The script will output TypeScript code like:

```typescript
export const menuData: MenuCategory[] = [
  {
    name: "Starters",
    items: [
      { id: "s1", name: "...", price: 7.50, category: "Starters" }
    ]
  }
]
```

Copy everything between `---START---` and `---END---`.

### Step 5: Update menu.ts

1. Open `data/menu.ts` in your editor
2. Find the `export const menuData` line
3. Replace the entire `menuData` array with your copied code
4. Save the file

### Step 6: Review and Clean Up

- Check that categories make sense
- Verify prices are correct
- Add descriptions where helpful
- Fix any formatting issues

## Option 2: Manual Entry (15 minutes)

If the automatic script doesn't work, manually copy the menu:

### Step 1: Create a Spreadsheet

Create a simple spreadsheet with columns:

| Category | Name | Price | Description |
|----------|------|-------|-------------|
| Starters | Greek Salad | 7.50 | Fresh vegetables with feta |
| ... | ... | ... | ... |

### Step 2: Fill in the Data

Visit the menu page and copy each item:

1. **Category:** Section name (Starters, Mains, Desserts, etc.)
2. **Name:** Dish name
3. **Price:** Price in EUR (just the number)
4. **Description:** (Optional) Short description

### Step 3: Convert to TypeScript

For each category, create this structure:

```typescript
{
  name: "Category Name",
  items: [
    {
      id: "unique-id",        // s1, s2, m1, m2, etc.
      name: "Dish Name",
      price: 12.50,
      category: "Category Name",
      description: "Optional description"
    },
    // ... more items
  ]
}
```

### ID Naming Convention

- Starters: `s1`, `s2`, `s3`, ...
- Mains: `m1`, `m2`, `m3`, ...
- Desserts: `d1`, `d2`, `d3`, ...
- Beverages: `b1`, `b2`, `b3`, ...

### Step 4: Complete Example

```typescript
export const menuData: MenuCategory[] = [
  {
    name: "Starters",
    items: [
      {
        id: "s1",
        name: "Greek Salad",
        price: 7.50,
        category: "Starters",
        description: "Fresh vegetables with feta cheese"
      },
      {
        id: "s2",
        name: "Caesar Salad",
        price: 8.00,
        category: "Starters",
        description: "Classic Caesar with grilled chicken"
      }
    ]
  },
  {
    name: "Main Courses",
    items: [
      {
        id: "m1",
        name: "Grilled Salmon",
        price: 18.00,
        category: "Main Courses",
        description: "Fresh salmon with seasonal vegetables"
      },
      {
        id: "m2",
        name: "Beef Stroganoff",
        price: 16.50,
        category: "Main Courses",
        description: "Traditional recipe with rice"
      }
    ]
  },
  {
    name: "Desserts",
    items: [
      {
        id: "d1",
        name: "Tiramisu",
        price: 6.00,
        category: "Desserts"
      },
      {
        id: "d2",
        name: "Cheesecake",
        price: 6.50,
        category: "Desserts"
      }
    ]
  }
]
```

## Option 3: Ask Someone to Help

If you're not comfortable with the technical steps:

1. Share the menu URL with a tech-savvy friend
2. Ask them to format it using this guide
3. They can send you the completed `menu.ts` file
4. You just replace the file in your project

## Tips for Better Menu Data

### Include Only What People Will Order

You don't need to include EVERY item. Focus on:

- Popular dishes
- Items people are likely to order for group dinners
- Skip: condiments, sides that come with mains, variations

### Use Clear Names

❌ Bad: "SP #12"
✅ Good: "Special Grilled Chicken"

### Price Format

- Use decimal point (not comma): `12.50` not `12,50`
- Don't include currency symbol: `12.50` not `€12.50`
- Include cents even if zero: `10.00` not `10`

### Descriptions (Optional but Helpful)

Good descriptions help people choose:

- "Spicy" or "Mild"
- Main ingredients
- What comes with it
- Dietary info: "Vegetarian", "Gluten-free"

Examples:

```typescript
{
  id: "m1",
  name: "Thai Green Curry",
  price: 14.00,
  category: "Main Courses",
  description: "Spicy curry with chicken, vegetables, and rice (can be made vegetarian)"
}
```

## Testing Your Menu

After updating `menu.ts`:

1. Start the dev server: `npm run dev`
2. Visit http://localhost:3000
3. Check that:
   - All categories appear
   - All items are listed
   - Prices display correctly
   - Total calculation works when you select items

## Troubleshooting

### TypeScript Errors

**Error: "Expected '}'"**
- Check for missing commas between items
- Check for missing quotes around strings

**Error: "Type 'string' is not assignable to type 'number'"**
- Make sure prices are numbers without quotes: `12.50` not `"12.50"`

### Items Not Showing

- Check that each item has `id`, `name`, `price`, and `category`
- Verify category name matches between item and category object
- Look for typos

### Prices Wrong

- Verify you're using decimal point (.) not comma (,)
- Check that prices match the restaurant menu
- Ensure price is a number: `12.50` not `"12.50"`

### Build Fails

```bash
# Check for errors
npm run build

# The error message will show the line number and issue
```

## Quick Reference

### Minimum Required Fields

```typescript
{
  id: "unique-id",     // Required, unique string
  name: "Dish Name",   // Required, string
  price: 12.50,        // Required, number
  category: "Category" // Required, string
}
```

### With Optional Fields

```typescript
{
  id: "unique-id",
  name: "Dish Name",
  price: 12.50,
  category: "Category",
  description: "Optional description" // Optional, string
}
```

## Need Help?

If you're stuck:

1. Check the existing `menu.ts` file for examples
2. Copy the structure and just change the values
3. Test frequently with `npm run dev`
4. Ask a friend to review your syntax

Remember: You can always start with sample data and update it later!
