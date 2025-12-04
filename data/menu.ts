// Menu data structure for Odessa Resto
// TODO: Replace with actual menu items from https://www.odessaresto.ee/menyu

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

// INSTRUCTIONS FOR UPDATING MENU:
// 1. Visit https://www.odessaresto.ee/menyu
// 2. Copy menu items with prices
// 3. Replace the sample data below with actual items
// 4. Keep the same structure: { id, name, price, category }

export const menuData: MenuCategory[] = [
  {
    name: "Starters",
    items: [
      { id: "s1", name: "Greek Salad", price: 7.50, category: "Starters", description: "Fresh vegetables with feta cheese" },
      { id: "s2", name: "Caesar Salad", price: 8.00, category: "Starters", description: "Classic Caesar with chicken" },
      { id: "s3", name: "Soup of the Day", price: 5.50, category: "Starters" },
    ]
  },
  {
    name: "Main Courses",
    items: [
      { id: "m1", name: "Grilled Salmon", price: 18.00, category: "Main Courses", description: "With seasonal vegetables" },
      { id: "m2", name: "Beef Stroganoff", price: 16.50, category: "Main Courses", description: "Traditional recipe" },
      { id: "m3", name: "Chicken Kiev", price: 14.00, category: "Main Courses" },
      { id: "m4", name: "Vegetarian Pasta", price: 12.00, category: "Main Courses", description: "Fresh pasta with vegetables" },
    ]
  },
  {
    name: "Desserts",
    items: [
      { id: "d1", name: "Tiramisu", price: 6.00, category: "Desserts" },
      { id: "d2", name: "Cheesecake", price: 6.50, category: "Desserts" },
      { id: "d3", name: "Ice Cream", price: 4.50, category: "Desserts" },
    ]
  },
  {
    name: "Beverages",
    items: [
      { id: "b1", name: "Soft Drink", price: 3.00, category: "Beverages" },
      { id: "b2", name: "Coffee", price: 3.50, category: "Beverages" },
      { id: "b3", name: "Tea", price: 2.50, category: "Beverages" },
      { id: "b4", name: "Juice", price: 4.00, category: "Beverages" },
    ]
  }
];

// Helper function to get all menu items as a flat array
export const getAllMenuItems = (): MenuItem[] => {
  return menuData.flatMap(category => category.items);
};

// Helper function to get item by ID
export const getMenuItemById = (id: string): MenuItem | undefined => {
  return getAllMenuItems().find(item => item.id === id);
};
