import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { useAuth } from "./_core/hooks/useAuth";
import { Loader2 } from "lucide-react";
import { lazy, Suspense } from "react";
import BottomNavigation from "./components/BottomNavigation";

const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const VendorDashboard = lazy(() => import("./pages/vendor/Dashboard"));
const CustomerDashboard = lazy(() => import("./pages/customer/Dashboard"));
const Shop = lazy(() => import("./pages/Shop"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
import Login from "./pages/Login";
import Register from "./pages/Register";

function Router() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-dramatic flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-accent" />
          <p className="text-foreground text-lg font-bold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {/* Public routes */}
      <Route path={"/"} component={Home} />
      <Route path={"/login"} component={Login} />
      <Route path={"/register"} component={Register} />
      <Route
        path={"/shop"}
        component={() => (
          <Suspense fallback={<div>Loading...</div>}>
            <Shop />
          </Suspense>
        )}
      />
      <Route
        path={"/cart"}
        component={() => (
          <Suspense fallback={<div>Loading...</div>}>
            <Cart />
          </Suspense>
        )}
      />
      <Route
        path={"/checkout"}
        component={() => (
          <Suspense fallback={<div>Loading...</div>}>
            <Checkout />
          </Suspense>
        )}
      />

      {/* Admin routes */}
      {user?.role === "admin" && (
        <Route
          path={"/admin/*"}
          component={() => (
            <Suspense fallback={<div>Loading...</div>}>
              <AdminDashboard />
            </Suspense>
          )}
        />
      )}

      {/* Vendor routes */}
      {user?.role === "vendor" && (
        <Route
          path={"/vendor/*"}
          component={() => (
            <Suspense fallback={<div>Loading...</div>}>
              <VendorDashboard />
            </Suspense>
          )}
        />
      )}

      {/* Customer routes */}
      {user?.role === "customer" && (
        <Route
          path={"/customer/*"}
          component={() => (
            <Suspense fallback={<div>Loading...</div>}>
              <CustomerDashboard />
            </Suspense>
          )}
        />
      )}

      {/* Fallback */}
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
          <BottomNavigation />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
