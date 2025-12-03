export interface Category {
  id: number;
  name: string;
  icon: string;
  iconLibrary: 'Ionicons' | 'MaterialIcons' | 'FontAwesome';
  iconName: string;
  color: string;
  darkColor: string;
}

export const categories: Category[] = [
  { id: 1, name: 'Fruits', icon: '🍎', iconLibrary: 'Ionicons', iconName: 'nutrition', color: '#fee2e2', darkColor: '#7f1d1d' },
  { id: 2, name: 'Vegetables', icon: '🥬', iconLibrary: 'Ionicons', iconName: 'leaf', color: '#dcfce7', darkColor: '#14532d' },
  { id: 3, name: 'Dairy', icon: '🥛', iconLibrary: 'Ionicons', iconName: 'cafe', color: '#dbeafe', darkColor: '#1e3a8a' },
  { id: 4, name: 'Electronics', icon: '📱', iconLibrary: 'Ionicons', iconName: 'phone-portrait', color: '#e9d5ff', darkColor: '#581c87' },
  { id: 5, name: 'Clothes', icon: '👕', iconLibrary: 'Ionicons', iconName: 'shirt', color: '#fce7f3', darkColor: '#831843' },
  { id: 6, name: 'Snacks', icon: '🍿', iconLibrary: 'Ionicons', iconName: 'fast-food', color: '#fef3c7', darkColor: '#78350f' },
];

export const getCategoryByName = (name: string): Category | undefined => {
  return categories.find((cat) => cat.name.toLowerCase() === name.toLowerCase());
};

export const getCategoryColor = (categoryName: string, isDark: boolean = false): string => {
  const category = getCategoryByName(categoryName);
  return isDark ? (category?.darkColor || '#374151') : (category?.color || '#f3f4f6');
};

