/**
 * Menu Extractor Script
 *
 * Instructions:
 * 1. Visit the restaurant menu page in your browser
 * 2. Open DevTools Console (F12, then click "Console" tab)
 * 3. Copy and paste this ENTIRE script into the console
 * 4. Press Enter to run it
 * 5. The script will try to extract menu items
 * 6. Copy the output and use it to update data/menu.ts
 *
 * Note: This script may need adjustments based on the website's structure.
 * If it doesn't work, you'll need to manually copy the menu items.
 */

(function() {
  console.log('🍽️ Restaurant Menu Extractor v1.0');
  console.log('Attempting to extract menu items...\n');

  // Common selectors for menu items (adjust as needed)
  const possibleSelectors = [
    '.menu-item',
    '.dish',
    '.food-item',
    '[class*="menu"]',
    '[class*="dish"]',
    '[class*="item"]',
  ];

  let menuItems = [];
  let foundSelector = null;

  // Try each selector
  for (const selector of possibleSelectors) {
    const elements = document.querySelectorAll(selector);
    if (elements.length > 3) { // At least 3 items found
      foundSelector = selector;

      elements.forEach((element, index) => {
        // Try to find name
        const nameEl = element.querySelector('[class*="name"], [class*="title"], h3, h4')
          || element;
        const name = nameEl?.textContent?.trim();

        // Try to find price
        const priceEl = element.querySelector('[class*="price"], [class*="cost"]');
        const priceText = priceEl?.textContent?.trim() || '';
        const priceMatch = priceText.match(/[\d.,]+/);
        const price = priceMatch ? parseFloat(priceMatch[0].replace(',', '.')) : 0;

        // Try to find description
        const descEl = element.querySelector('[class*="desc"], p');
        const description = descEl?.textContent?.trim();

        if (name && price > 0) {
          menuItems.push({
            id: `item${index + 1}`,
            name: name,
            price: price,
            category: 'Main Menu', // You'll need to adjust this
            description: description || undefined
          });
        }
      });

      if (menuItems.length > 0) {
        break;
      }
    }
  }

  if (menuItems.length === 0) {
    console.log('❌ Could not automatically extract menu items.');
    console.log('\n📝 Manual extraction guide:');
    console.log('1. Look at the page structure');
    console.log('2. Find the HTML elements containing menu items');
    console.log('3. Copy name and price for each item');
    console.log('4. Format as: { id: "m1", name: "Dish Name", price: 12.50, category: "Category" }');
    return;
  }

  console.log(`✅ Found ${menuItems.length} menu items using selector: ${foundSelector}\n`);

  // Group by price range as a simple category guess
  const starters = menuItems.filter(i => i.price < 10);
  const mains = menuItems.filter(i => i.price >= 10 && i.price < 20);
  const premium = menuItems.filter(i => i.price >= 20);

  const menuData = [];

  if (starters.length > 0) {
    menuData.push({
      name: 'Starters & Salads',
      items: starters.map((item, idx) => ({ ...item, id: `s${idx + 1}`, category: 'Starters & Salads' }))
    });
  }

  if (mains.length > 0) {
    menuData.push({
      name: 'Main Courses',
      items: mains.map((item, idx) => ({ ...item, id: `m${idx + 1}`, category: 'Main Courses' }))
    });
  }

  if (premium.length > 0) {
    menuData.push({
      name: 'Premium Dishes',
      items: premium.map((item, idx) => ({ ...item, id: `p${idx + 1}`, category: 'Premium Dishes' }))
    });
  }

  // Output TypeScript format
  console.log('📋 Copy this TypeScript code to data/menu.ts:\n');
  console.log('---START---');
  console.log('export const menuData: MenuCategory[] = ');
  console.log(JSON.stringify(menuData, null, 2));
  console.log('---END---');

  // Also output simple JSON for verification
  console.log('\n\n📊 All items (for verification):');
  console.table(menuItems);

  console.log('\n✏️ Next steps:');
  console.log('1. Copy the code between ---START--- and ---END---');
  console.log('2. Open data/menu.ts in your editor');
  console.log('3. Replace the menuData export with the copied code');
  console.log('4. Review and adjust categories as needed');
  console.log('5. Fix any incorrect names or prices');
  console.log('6. Add descriptions if missing');
})();
