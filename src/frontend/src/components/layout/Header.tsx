import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Search, Menu, Package } from 'lucide-react';
import { useState } from 'react';
import BrandLogo from '../branding/BrandLogo';
import SearchInput from '../search/SearchInput';
import WhatsAppLink from '../contact/WhatsAppLink';
import { useCart } from '../../hooks/useCart';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Header() {
  const navigate = useNavigate();
  const { items } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + Number(item.quantity), 0);

  const handleSearch = (query: string) => {
    navigate({ to: '/products', search: { q: query } });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center gap-4">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                className="text-lg font-semibold hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/categories"
                className="text-lg font-semibold hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link
                to="/products"
                className="text-lg font-semibold hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Products
              </Link>
              <WhatsAppLink />
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" className="flex items-center gap-2">
          <BrandLogo />
          <span className="hidden font-display text-xl font-bold text-foreground sm:inline-block">
            LifeCart Nepal
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/categories" className="text-sm font-medium hover:text-primary">
            Categories
          </Link>
          <Link to="/products" className="text-sm font-medium hover:text-primary">
            All Products
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden w-64 lg:block">
            <SearchInput onSearch={handleSearch} />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => navigate({ to: '/products' })}
          >
            <Search className="h-5 w-5" />
          </Button>

          <div className="hidden md:block">
            <WhatsAppLink variant="compact" />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => navigate({ to: '/cart' })}
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <Badge className="absolute -right-1 -top-1 h-5 min-w-[1.25rem] rounded-full px-1 text-xs">
                {totalItems}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
