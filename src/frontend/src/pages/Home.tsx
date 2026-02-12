import { Link } from '@tanstack/react-router';
import { ArrowRight, Package, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import WorldwideDeliveryBadge from '../components/shipping/WorldwideDeliveryBadge';
import CategoryCard from '../components/categories/CategoryCard';
import { useCategories } from '../hooks/useCategories';

export default function Home() {
  const { categories } = useCategories();
  const featuredCategories = categories.slice(0, 6);

  return (
    <div className="space-y-16 pb-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                  Welcome to <span className="text-primary">LifeCart Nepal</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Your trusted online marketplace delivering quality products worldwide
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <WorldwideDeliveryBadge />
              </div>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="gap-2">
                  <Link to="/products">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/categories">Browse Categories</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/lifecart-nepal-hero.dim_1600x600.png"
                alt="LifeCart Nepal"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Package className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 font-semibold">Wide Selection</h3>
              <p className="text-sm text-muted-foreground">
                Thousands of products across multiple categories
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Truck className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 font-semibold">Worldwide Delivery</h3>
              <p className="text-sm text-muted-foreground">
                We ship to customers around the globe
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Shield className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 font-semibold">Secure Payments</h3>
              <p className="text-sm text-muted-foreground">
                Multiple payment options for your convenience
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {featuredCategories.length > 0 && (
        <section className="container">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold">Shop by Category</h2>
            <Button asChild variant="ghost">
              <Link to="/categories">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((category) => (
              <CategoryCard key={category.name} category={category.name} productCount={category.count} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
