import { CategoryCard } from '@/components/CategoryCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { API_ENDPOINTS } from '@/constants/api';
import { categories } from '@/constants/categories';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    SafeAreaView,
    StyleSheet,
    TextInput,
    useColorScheme,
    View,
} from 'react-native';

interface Product {
  _id: string;
  category?: string;
  price: number;
}

export default function CategoriesScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setError(null);
      const response = await fetch(API_ENDPOINTS.PRODUCTS);
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch products';
      setError(errorMessage);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchProducts();
  };

  const getProductCount = (categoryName: string): number => {
    return products.filter((p) => p.category === categoryName).length;
  };

  const getTotalValue = (categoryName: string): number => {
    return products
      .filter((p) => p.category === categoryName)
      .reduce((sum, p) => sum + (p.price || 0), 0);
  };

  const mostPopularCategory = useMemo(() => {
    const categoryCounts = categories.map((cat) => ({
      category: cat.name,
      count: products.filter((p) => p.category === cat.name).length,
    }));
    const maxCount = Math.max(...categoryCounts.map((c) => c.count));
    return categoryCounts.find((c) => c.count === maxCount && c.count > 0)?.category;
  }, [products]);

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategoryPress = (categoryName: string) => {
    router.push(`/(tabs)/category/${encodeURIComponent(categoryName)}`);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.center}>
          <ActivityIndicator size="large" />
          <ThemedText style={styles.loadingText}>Loading categories...</ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.center}>
          <ThemedText type="title" style={styles.errorTitle}>
            Error
          </ThemedText>
          <ThemedText style={styles.errorText}>{error}</ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <ThemedView style={[styles.header, isDark && styles.headerDark]}>
        <ThemedText type="title" style={styles.headerTitle}>
          Browse Categories
        </ThemedText>
        <View style={styles.searchContainer}>
          <TextInput
            style={[styles.searchInput, isDark && styles.searchInputDark]}
            placeholder="Search categories..."
            placeholderTextColor={isDark ? '#9ca3af' : '#999'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </ThemedView>
      <FlatList
        data={filteredCategories}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <CategoryCard
              category={item}
              productCount={getProductCount(item.name)}
              totalValue={getTotalValue(item.name)}
              isMostPopular={item.name === mostPopularCategory}
              onPress={() => handleCategoryPress(item.name)}
            />
          </View>
        )}
        ListEmptyComponent={
          <ThemedView style={styles.center}>
            <ThemedText style={[styles.emptyText, isDark && styles.emptyTextDark]}>
              No categories found
            </ThemedText>
          </ThemedView>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#151718',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    backgroundColor: '#059669',
    padding: 16,
    paddingBottom: 12,
  },
  headerDark: {
    backgroundColor: '#047857',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#fff',
  },
  searchContainer: {
    marginTop: 8,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#11181C',
  },
  searchInputDark: {
    backgroundColor: '#374151',
    color: '#fff',
  },
  listContent: {
    padding: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '48%',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    opacity: 0.7,
  },
  errorTitle: {
    fontSize: 24,
    marginBottom: 8,
    color: '#ff3b30',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#ff3b30',
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
  },
  emptyTextDark: {
    color: '#9ca3af',
  },
});

