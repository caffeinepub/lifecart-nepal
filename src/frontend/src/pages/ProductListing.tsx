import { useState, useMemo } from 'react';
import { useSearch } from '@tanstack/react-router';
import ProductGrid from '../components/products/ProductGrid';
import SortSelect from '../components/products/SortSelect';
import CategoryFilter from '../components/products/CategoryFilter';
import SearchInput from '../components/search/SearchInput';
import { useAllProducts, useSearchProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductListing() {
  const search = useSearch({ strict: false }) as { q?: string; category?: string };
  const [sortBy, setSortBy] = useState('default');
  const [selectedCategory, setSelectedCategory] = useState(search.category || 'all');
  const [searchQuery, setSearchQuery] = useState(search.q || '');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  const { data: allProducts, isLoading: allLoading } = useAllProducts();
  const { data: searchResults, isLoading: searchLoading } = useSearchProducts(searchQuery);
  const { categories } = useCategories();

  const isLoading = searchQuery ? searchLoading : allLoading;
  const baseProducts = searchQuery ? searchResults : allProducts;

  const filteredAndSortedProducts = useMemo(() => {
    if (!baseProducts) return [];

    let filtered = [...baseProducts];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [baseProducts, selectedCategory, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / pageSize);
  const paginatedProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const categoryNames = categories.map((c) => c.name);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold">All Products</h1>
        <p className="mt-2 text-muted-foreground">
          {filteredAndSortedProducts.length} products available
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 gap-4">
          <div className="flex-1 md:max-w-md">
            <SearchInput onSearch={setSearchQuery} />
          </div>
          <CategoryFilter
            categories={categoryNames}
            value={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>
        <SortSelect value={sortBy} onChange={setSortBy} />
      </div>

      <ProductGrid products={paginatedProducts} isLoading={isLoading} />

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
