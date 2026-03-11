import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { ShoppingCart, Store, TrendingUp, Shield } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-dramatic text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Store className="w-6 h-6 text-accent-foreground font-bold" />
            </div>
            <span className="text-2xl font-bold text-foreground">MarketHub</span>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">Welcome, {user?.name}</span>
                {user?.role === "admin" && (
                  <Link href="/admin">
                    <Button variant="default" size="sm">
                      Admin Dashboard
                    </Button>
                  </Link>
                )}
                {user?.role === "vendor" && (
                  <Link href="/vendor">
                    <Button variant="default" size="sm">
                      Vendor Dashboard
                    </Button>
                  </Link>
                )}
                {user?.role === "customer" && (
                  <Link href="/customer">
                    <Button variant="default" size="sm">
                      Browse Products
                    </Button>
                  </Link>
                )}
              </>
            ) : (
              <>
                <a href={getLoginUrl()}>
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </a>
                <Link href="/register">
                  <Button variant="default" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Welcome to <span className="text-accent">MarketHub</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A revolutionary multi-vendor marketplace platform with elegant design, seamless payments in Rupiah and Pi Network, and powerful vendor tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {!isAuthenticated && (
                <>
                  <a href={getLoginUrl()}>
                    <Button size="lg" className="w-full sm:w-auto">
                      Start Shopping
                    </Button>
                  </a>
                  <Link href="/register">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      Become a Vendor
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Geometric accent */}
          <div className="relative h-96 geometric-accent">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Why Choose MarketHub?</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Feature 1 */}
          <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
              <ShoppingCart className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Easy Shopping</h3>
            <p className="text-sm text-muted-foreground">Browse thousands of products from verified vendors with secure checkout.</p>
          </div>

          {/* Feature 2 */}
          <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
              <Store className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Vendor Tools</h3>
            <p className="text-sm text-muted-foreground">Powerful dashboard to manage products, orders, and track sales in real-time.</p>
          </div>

          {/* Feature 3 */}
          <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Multi-Currency</h3>
            <p className="text-sm text-muted-foreground">Pay with Rupiah (IDR) or Pi Network cryptocurrency with real-time conversion.</p>
          </div>

          {/* Feature 4 */}
          <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Secure & Trusted</h3>
            <p className="text-sm text-muted-foreground">Enterprise-grade security with verified vendors and buyer protection.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <div className="bg-gradient-to-r from-accent/20 to-transparent border border-accent/30 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and vendors on MarketHub today. Experience the future of online shopping.
          </p>
          {!isAuthenticated && (
            <a href={getLoginUrl()}>
              <Button size="lg">Start Your Journey</Button>
            </a>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20 py-8">
        <div className="container text-center text-muted-foreground text-sm">
          <p>&copy; 2026 MarketHub. All rights reserved. Crafted with elegance and precision.</p>
        </div>
      </footer>
    </div>
  );
}
