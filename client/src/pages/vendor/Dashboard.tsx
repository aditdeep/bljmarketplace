import { useTranslation } from 'react-i18next';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut, Package, ShoppingCart, BarChart3 } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function VendorDashboard() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Fetch vendor profile
  const { data: vendorProfile } = trpc.vendor.profile.get.useQuery();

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
              <h1 className="text-xl font-bold text-foreground">{t('vendor.dashboard')}</h1>
              <p className="text-xs text-muted-foreground">{vendorProfile?.storeName || t('vendor.manageStore')}</p>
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
                <p className="text-sm text-muted-foreground mb-1">{t('vendor.totalSales')}</p>
                <p className="text-2xl font-bold text-foreground">π 0.00</p>
              </div>
              <div className="w-8 h-8 text-accent opacity-50 text-lg">π</div>
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('vendor.activeProducts')}</p>
                <p className="text-2xl font-bold text-foreground">0</p>
              </div>
              <Package className="w-8 h-8 text-orange-500 opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('vendor.pendingOrders')}</p>
                <p className="text-2xl font-bold text-foreground">0</p>
              </div>
              <ShoppingCart className="w-8 h-8 text-teal-500 opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t('vendor.commission')}</p>
                <p className="text-2xl font-bold text-foreground">π 0.00</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-500 opacity-50" />
            </div>
          </div>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">{t('vendor.myProducts')}</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">{t('vendor.orders')}</span>
            </TabsTrigger>
            <TabsTrigger value="sales" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">{t('vendor.salesReport')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('vendor.myProducts')}</h2>
              <p className="text-muted-foreground">{t('vendor.myProductsDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <Package className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Product management coming soon...</p>
              </div>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('vendor.orders')}</h2>
              <p className="text-muted-foreground">{t('vendor.ordersDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <ShoppingCart className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Order management coming soon...</p>
              </div>
            </div>
          </TabsContent>

          {/* Sales Report Tab */}
          <TabsContent value="sales" className="space-y-4">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{t('vendor.salesReport')}</h2>
              <p className="text-muted-foreground">{t('vendor.salesReportDesc')}</p>
              <div className="mt-6 text-center py-12 border border-dashed border-border/50 rounded-lg">
                <BarChart3 className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Sales analytics coming soon...</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
