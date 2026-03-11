import { useTranslation } from 'react-i18next';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useLocation } from 'wouter';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Cart() {
  const { t } = useTranslation();
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [, navigate] = useLocation();

  const totalPrice = getTotalPrice();

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Cart is empty');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gradient-dramatic pb-20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">{t('cart.cart')}</h1>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {items.length === 0 ? (
              <div className="bg-card border border-border/50 rounded-xl p-12 text-center">
                <ShoppingCart className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-4">{t('cart.emptyCart')}</p>
                <Button onClick={() => navigate('/shop')}>
                  {t('cart.continueShopping')}
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="bg-card border border-border/50 rounded-xl p-6 flex gap-6"
                  >
                    {/* Product Image */}
                    {item.image && (
                      <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{item.productName}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{item.vendorName}</p>
                      <p className="text-lg font-bold text-accent">π {item.price}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-4">
                      <div className="flex items-center gap-2 bg-muted rounded-lg p-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-1 hover:bg-background rounded"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value) || 1)}
                          className="w-12 text-center border-0 bg-transparent"
                          min="1"
                        />
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="p-1 hover:bg-background rounded"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-2">
                          π {(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-600 transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          {t('cart.remove')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border/50 rounded-xl p-6 sticky top-24">
              <h2 className="text-lg font-bold text-foreground mb-6">{t('payment.orderSummary')}</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border/50">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('payment.subtotal')}</span>
                  <span className="font-semibold">π {totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('payment.shipping')}</span>
                  <span className="font-semibold">π 0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('payment.tax')}</span>
                  <span className="font-semibold">π 0.00</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="font-bold text-foreground">{t('payment.total')}</span>
                <span className="text-2xl font-bold text-accent">π {totalPrice.toFixed(2)}</span>
              </div>

              <Button
                className="w-full mb-3"
                onClick={handleCheckout}
                disabled={items.length === 0}
              >
                {t('payment.checkout')}
              </Button>

              {items.length > 0 && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    clearCart();
                    navigate('/shop');
                  }}
                >
                  {t('cart.continueShopping')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
