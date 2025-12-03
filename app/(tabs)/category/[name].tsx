import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { API_ENDPOINTS } from '@/constants/api';
import { getCategoryByName } from '@/constants/categories';

interface Product {
  _id: string;
  name: string;
  price: number;
  imageUrl?: string;
  category?: string;
  description?: string;
  stock: number;
}

export default function CategoryDetailScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const categoryName = decodeURIComponent(name || '');
  const category = getCategoryByName(categoryName);

  useEffect(() => {
    fetchProducts();
  }, [categoryName]);

  const fetchProducts = async () => {
    try {
      setError(null);
      const url = `${API_ENDPOINTS.PRODUCTS}?category=${encodeURIComponent(categoryName)}`;
      const response = await fetch(url);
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

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.center}>
          <ActivityIndicator size="large" />
          <ThemedText style={styles.loadingText}>Loading products...</ThemedText>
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

  const headerBgColor = category
    ? isDark
      ? category.darkColor
      : category.color
    : isDark
    ? '#374151'
    : '#059669';

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <ThemedView style={[styles.header, { backgroundColor: headerBgColor }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <ThemedText style={styles.backButtonText}>Back</ThemedText>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          {category && (
            <Ionicons
              name={category.iconName as any}
              size={48}
              color="#fff"
              style={styles.categoryIcon}
            />
          )}
          <ThemedText type="title" style={styles.headerTitle}>
            {categoryName}
          </ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </ThemedText>
        </View>
      </ThemedView>
      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <ThemedView style={[styles.card, isDark && styles.cardDark]}>
            <Image
              source={{
                uri: item.imageUrl || 'https://via.placeholder.com/150',
              }}
              style={styles.image}
              contentFit="cover"
            />
            <View style={styles.cardContent}>
              <ThemedText type="defaultSemiBold" style={[styles.productName, isDark && styles.textDark]}>
                {item.name}
              </ThemedText>
              <ThemedText style={styles.price}>₹{item.price}</ThemedText>
              {item.description && (
                <ThemedText style={[styles.description, isDark && styles.textDark]} numberOfLines={2}>
                  {item.description}
                </ThemedText>
              )}
              <ThemedText style={[styles.stock, isDark && styles.textDark]}>
                Stock: {item.stock} {item.stock === 1 ? 'item' : 'items'}
              </ThemedText>
            </View>
          </ThemedView>
        )}
        ListEmptyComponent={
          <ThemedView style={styles.center}>
            <ThemedText style={[styles.emptyText, isDark && styles.emptyTextDark]}>
              No products found in this category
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
    paddingTop: 8,
  },
  backButton: {
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  headerContent: {
    alignItems: 'center',
  },
  categoryIcon: {
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.9,
    color: '#fff',
  },
  listContent: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardDark: {
    backgroundColor: '#374151',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  textDark: {
    color: '#fff',
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    opacity: 0.6,
    marginBottom: 4,
  },
  stock: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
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

