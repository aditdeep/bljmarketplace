import { useTranslation } from 'react-i18next';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { Home, ShoppingCart, Package, User, Store } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BottomNavigation() {
  const { t } = useTranslation();
  const [location, navigate] = useLocation();
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  const navItems = [
    { path: '/', icon: Home, label: t('navigation.home') },
    { path: '/shop', icon: ShoppingCart, label: t('navigation.shop') },
    { path: '/cart', icon: Package, label: t('navigation.cart') },
    ...(user?.role === 'vendor' ? [{ path: '/vendor', icon: Store, label: t('navigation.vendor') }] : []),
    ...(user?.role === 'admin' ? [{ path: '/admin', icon: Store, label: t('navigation.admin') }] : []),
    { path: '/account', icon: User, label: t('navigation.account') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 backdrop-blur-md md:hidden z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path || location.startsWith(item.path + '/');

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full gap-1 transition-colors',
                isActive ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
              )}
              title={item.label}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
