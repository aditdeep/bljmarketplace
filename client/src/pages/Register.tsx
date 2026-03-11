import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { UserPlus, Store, ShoppingCart } from "lucide-react";

export default function Register() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedRole, setSelectedRole] = useState<"customer" | "vendor" | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-gradient-dramatic flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-card border border-border/50 rounded-2xl p-8 backdrop-blur-sm">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Join MarketHub</h1>
            <p className="text-muted-foreground">Choose your role to get started</p>
          </div>

          {/* Role Selection */}
          {!selectedRole ? (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Customer Option */}
              <button
                onClick={() => setSelectedRole("customer")}
                className="group relative bg-card border border-border/50 rounded-xl p-8 hover:border-accent/50 transition-all hover:shadow-glow-teal"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative space-y-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">I'm a Customer</h3>
                    <p className="text-sm text-muted-foreground">Browse products, make purchases, and leave reviews</p>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>✓ Shop from multiple vendors</li>
                    <li>✓ Secure checkout</li>
                    <li>✓ Order tracking</li>
                    <li>✓ Leave reviews & ratings</li>
                  </ul>
                </div>
              </button>

              {/* Vendor Option */}
              <button
                onClick={() => setSelectedRole("vendor")}
                className="group relative bg-card border border-border/50 rounded-xl p-8 hover:border-accent/50 transition-all hover:shadow-glow-orange"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative space-y-4">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <Store className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">I'm a Vendor</h3>
                    <p className="text-sm text-muted-foreground">Sell your products and grow your business</p>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>✓ Manage your store</li>
                    <li>✓ Upload products</li>
                    <li>✓ Track sales & commissions</li>
                    <li>✓ Multi-currency support</li>
                  </ul>
                </div>
              </button>
            </div>
          ) : (
            /* Sign Up Form */
            <div className="space-y-6">
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <p className="text-sm text-foreground mb-4">
                  Signing up as a <span className="font-bold">{selectedRole === "customer" ? "Customer" : "Vendor"}</span>
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  {selectedRole === "customer"
                    ? "Create an account to start shopping on MarketHub with secure payments in Rupiah or Pi Network."
                    : "Create a vendor account to start selling your products. You'll need to provide store information and payment details."}
                </p>
                <a href={getLoginUrl()} className="block">
                  <Button className="w-full" size="lg">
                    Continue with Manus
                  </Button>
                </a>
              </div>

              <button
                onClick={() => setSelectedRole(null)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to role selection
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground text-center">
              Already have an account?{" "}
              <a href="/login" className="text-accent hover:text-accent/80 transition-colors font-medium">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
