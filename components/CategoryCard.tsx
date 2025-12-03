import { Category } from '@/constants/categories';
import { Ionicons } from '@expo/vector-icons';
import React, { useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native';
import { ThemedText } from './themed-text';

interface CategoryCardProps {
  category: Category;
  productCount: number;
  totalValue?: number;
  isMostPopular?: boolean;
  onPress: () => void;
}

export function CategoryCard({ category, productCount, totalValue, isMostPopular, onPress }: CategoryCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const backgroundColor = isDark ? category.darkColor : category.color;
  const textColor = isDark ? '#fff' : '#11181C';

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[styles.card, { backgroundColor }]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}>
        {isMostPopular && (
          <View style={styles.badge}>
            <ThemedText style={styles.badgeText}>Most Popular</ThemedText>
          </View>
        )}
        <View style={styles.iconContainer}>
          <Ionicons name={category.iconName as any} size={40} color={isDark ? '#fff' : '#059669'} />
        </View>
        <ThemedText type="defaultSemiBold" style={[styles.categoryName, { color: textColor }]}>
          {category.name}
        </ThemedText>
        <ThemedText style={[styles.productCount, { color: textColor }]}>
          {productCount} {productCount === 1 ? 'product' : 'products'}
        </ThemedText>
        {totalValue !== undefined && totalValue > 0 && (
          <ThemedText style={[styles.totalValue, { color: textColor }]}>
            ₹{totalValue.toLocaleString()}
          </ThemedText>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 160,
    justifyContent: 'space-between',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#059669',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  iconContainer: {
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  productCount: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 2,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
});

