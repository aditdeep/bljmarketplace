import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { ShoppingCart, LogOut } from "lucide-react";
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function CustomerDashboard() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-dramatic">
      <header className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">My Store</h1>
              <p className="text-xs text-muted-foreground">Browse and shop</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              {t('common.logout')}
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Orders", value: "--", icon: "🛒" },
            { label: "Pending", value: "--", icon: "⏳" },
            { label: "Delivered", value: "--", icon: "✅" },
            { label: "Wishlist", value: "--", icon: "❤️" },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-border/50 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className="text-3xl">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Browse Products", description: "Explore our marketplace", color: "from-accent" },
            { title: "My Orders", description: "View your order history", color: "from-orange-500" },
            { title: "My Wishlist", description: "Saved items for later", color: "from-teal-500" },
            { title: "Account", description: "Manage your profile", color: "from-blue-500" },
          ].map((item) => (
            <div
              key={item.title}
              className={`bg-gradient-to-br ${item.color} to-transparent border border-border/50 rounded-xl p-6 hover:border-accent/50 transition-all cursor-pointer`}
            >
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
