import { useTranslation } from 'react-i18next';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut, Users, Package, Folder, ShoppingCart } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Fetch admin stats
  const { data: stats } = trpc.admin.getStats.useQuery();

  return (
    <div className="min-h-screen bg-gradient-dramatic pb-20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">{t('admin.dashboard')}</h1>
              <p className="text-xs text-muted-foreground">{t('admin.administration')}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            {t('common.logout')}
          </Button>
        </div>
      </header>

      <main className="container py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('admin.totalVendors')}</p>
                <p className="text-2xl font-bold text-foreground">{stats?.vendorCount || 0}</p>
              </div>
              <Users className="w-8 h-8 text-accent opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('admin.totalProducts')}</p>
                <p className="text-2xl font-bold text-foreground">{stats?.productCount || 0}</p>
              </div>
              <Package className="w-8 h-8 text-orange-500 opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('admin.totalOrders')}</p>
                <p className="text-2xl font-bold text-foreground">{stats?.orderCount || 0}</p>
              </div>
              <ShoppingCart className="w-8 h-8 text-teal-500 opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('admin.revenue')}</p>
                <p className="text-2xl font-bold text-foreground">π {stats?.totalRevenue?.toFixed(2) || '0.00'}</p>
              </div>
              <div className="w-8 h-8 text-accent opacity-50 text-lg">π</div>
            </div>
          </div>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="vendors" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="vendors" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">{t('admin.manageVendors')}</span>
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">{t('admin.manageProducts')}</span>
            </TabsTrigger>
            <TabsTrigger value="categories" className="flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span className="hidden sm:inline">{t('admin.manageCategories')}</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">{t('admin.viewOrders')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Vendors Tab */}
          <TabsContent value="vendors" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('admin.manageVendors')}</h2>
              <p className="text-muted-foreground">{t('admin.manageVendorsDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <Users className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Vendor management coming soon...</p>
              </div>
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('admin.manageProducts')}</h2>
              <p className="text-muted-foreground">{t('admin.manageProductsDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <Package className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Product management coming soon...</p>
              </div>
            </div>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('admin.manageCategories')}</h2>
              <p className="text-muted-foreground">{t('admin.manageCategoriesDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <Folder className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Category management coming soon...</p>
              </div>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('admin.viewOrders')}</h2>
              <p className="text-muted-foreground">{t('admin.viewOrdersDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <ShoppingCart className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Order management coming soon...</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
