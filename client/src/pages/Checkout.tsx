import { useTranslation } from 'react-i18next';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Loader2, ArrowLeft } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Checkout() {
  const { t } = useTranslation();
  const { items, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    shippingAddress: '',
    shippingCity: '',
    shippingZipCode: '',
    shippingPhone: '',
  });

  const totalPrice = getTotalPrice();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async () => {
    if (!formData.shippingAddress || !formData.shippingCity || !formData.shippingZipCode) {
      alert('Please fill in all shipping information');
      return;
    }

    if (items.length === 0) {
      alert('Cart is empty');
      return;
    }

    setIsProcessing(true);

    try {
      // Group items by vendor for order items
      const orderItems = items.map((item) => ({
        productId: item.productId,
        vendorId: item.vendorId,
        quantity: item.quantity,
        price: item.price,
      }));

      // Create order - placeholder for now
      // In real implementation, this would call the backend API
      console.log('Order data:', {
        items: orderItems,
        shippingAddress: formData.shippingAddress,
        shippingCity: formData.shippingCity,
        shippingZipCode: formData.shippingZipCode,
        shippingPhone: formData.shippingPhone,
        totalAmountPi: totalPrice.toString(),
        currency: 'PI',
      });

      // Simulate order creation
      setTimeout(() => {
        clearCart();
        alert('Order placed successfully! (Demo mode)');
        navigate('/');
      }, 1000);
    } catch (error: any) {
      console.error('Error placing order:', error);
      alert('Error placing order');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-dramatic pb-20">
        <header className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
          <div className="container py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-foreground">{t('payment.checkout')}</h1>
            <LanguageSwitcher />
          </div>
        </header>

        <main className="container py-12">
          <div className="text-center">
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Button onClick={() => navigate('/shop')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-dramatic pb-20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">{t('payment.checkout')}</h1>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border/50 rounded-xl p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Shipping Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    value={user?.name || ''}
                    disabled
                    className="bg-muted"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="bg-muted"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="shippingPhone"
                    value={formData.shippingPhone}
                    onChange={handleInputChange}
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Shipping Address
                  </label>
                  <Input
                    type="text"
                    name="shippingAddress"
                    value={formData.shippingAddress}
                    onChange={handleInputChange}
                    placeholder="Street address"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      City
                    </label>
                    <Input
                      type="text"
                      name="shippingCity"
                      value={formData.shippingCity}
                      onChange={handleInputChange}
                      placeholder="City"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      ZIP Code
                    </label>
                    <Input
                      type="text"
                      name="shippingZipCode"
                      value={formData.shippingZipCode}
                      onChange={handleInputChange}
                      placeholder="ZIP code"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-8 pt-8 border-t border-border/50">
                <h3 className="text-lg font-bold text-foreground mb-4">Payment Method</h3>
                <div className="bg-accent/10 border border-accent/50 rounded-lg p-4">
                  <p className="text-sm text-foreground font-medium">π Pi Network</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Pay securely with Pi Network cryptocurrency
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border/50 rounded-xl p-6 sticky top-24">
              <h2 className="text-lg font-bold text-foreground mb-6">{t('payment.orderSummary')}</h2>

              {/* Items */}
              <div className="space-y-3 mb-6 pb-6 border-b border-border/50 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.productName} x{item.quantity}
                    </span>
                    <span className="font-medium">
                      π {(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('payment.subtotal')}</span>
                  <span>π {totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('payment.shipping')}</span>
                  <span>π 0.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('payment.tax')}</span>
                  <span>π 0.00</span>
                </div>
              </div>

              <div className="flex justify-between mb-6 pb-6 border-t border-border/50 pt-6">
                <span className="font-bold">{t('payment.total')}</span>
                <span className="text-2xl font-bold text-accent">π {totalPrice.toFixed(2)}</span>
              </div>

              <Button
                className="w-full"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </Button>

              <Button
                variant="outline"
                className="w-full mt-3"
                onClick={() => navigate('/cart')}
                disabled={isProcessing}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Cart
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
