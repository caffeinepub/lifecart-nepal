import CategoryCard from '../components/categories/CategoryCard';
import { useCategories } from '../hooks/useCategories';
import { Skeleton } from '@/components/ui/skeleton';

export default function Categories() {
  const { categories, isLoading } = useCategories();

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold">All Categories</h1>
        <p className="mt-2 text-muted-foreground">Browse products by category</p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-lg text-muted-foreground">No categories available</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category.name} productCount={category.count} />
          ))}
        </div>
      )}
    </div>
  );
}
