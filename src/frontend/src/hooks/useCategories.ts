import { useMemo } from 'react';
import { useAllProducts } from './useProducts';

export function useCategories() {
  const { data: products, isLoading } = useAllProducts();

  const categories = useMemo(() => {
    if (!products) return [];
    const categoryMap = new Map<string, number>();
    products.forEach((product) => {
      categoryMap.set(product.category, (categoryMap.get(product.category) || 0) + 1);
    });
    return Array.from(categoryMap.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  return { categories, isLoading };
}
