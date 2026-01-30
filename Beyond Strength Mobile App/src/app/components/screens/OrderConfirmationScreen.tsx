import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';
import { CheckCircle, Package, Truck, Home } from 'lucide-react';

export function OrderConfirmationScreen() {
  const { setCurrentScreen } = useApp();
  const { orders } = useCart();
  
  // Get the most recent order
  const latestOrder = orders[0];
  
  useEffect(() => {
    // If no orders exist, redirect to marketplace
    if (!latestOrder) {
      setCurrentScreen('marketplace-home');
    }
  }, [latestOrder, setCurrentScreen]);
  
  if (!latestOrder) {
    return null;
  }
  
  return (
    <div className="pb-20">
      {/* Success Header */}
      <div className="bg-primary/10 p-6 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-4">
          <CheckCircle className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-2xl font-semibold mb-2">Order Confirmed!</h1>
        <p className="text-muted-foreground">
          Thank you for your purchase
        </p>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Order Number */}
        <Card className="p-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Order Number</p>
            <p className="font-mono font-semibold text-lg">{latestOrder.id}</p>
          </div>
        </Card>
        
        {/* Order Status */}
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Package className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Order Status</h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Badge className="mb-2">{latestOrder.status}</Badge>
              <p className="text-sm text-muted-foreground">
                We'll send you shipping confirmation when your order ships
              </p>
            </div>
          </div>
        </Card>
        
        {/* Shipping Address */}
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Shipping Address</h2>
          </div>
          
          <div className="text-sm space-y-1">
            <p className="font-medium">{latestOrder.shippingAddress.fullName}</p>
            <p className="text-muted-foreground">
              {latestOrder.shippingAddress.addressLine1}
            </p>
            {latestOrder.shippingAddress.addressLine2 && (
              <p className="text-muted-foreground">
                {latestOrder.shippingAddress.addressLine2}
              </p>
            )}
            <p className="text-muted-foreground">
              {latestOrder.shippingAddress.city}, {latestOrder.shippingAddress.state}{' '}
              {latestOrder.shippingAddress.zipCode}
            </p>
          </div>
        </Card>
        
        {/* Order Items */}
        <Card className="p-4">
          <h2 className="font-semibold mb-4">Order Items</h2>
          
          <div className="space-y-3">
            {latestOrder.items.map(item => (
              <div key={item.productId} className="flex gap-3">
                <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm line-clamp-2">
                    {item.product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-sm font-semibold">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <Separator className="my-4" />
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>
                $
                {latestOrder.items
                  .reduce(
                    (sum, item) => sum + item.product.price * item.quantity,
                    0
                  )
                  .toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>$9.99</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>
                $
                {(
                  latestOrder.items.reduce(
                    (sum, item) => sum + item.product.price * item.quantity,
                    0
                  ) * 0.08
                ).toFixed(2)}
              </span>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex justify-between">
            <span className="font-semibold text-lg">Total</span>
            <span className="font-semibold text-xl">
              ${latestOrder.total.toFixed(2)}
            </span>
          </div>
        </Card>
        
        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={() => setCurrentScreen('order-history')}
            className="w-full min-h-[56px]"
          >
            View Order History
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentScreen('marketplace-home')}
            className="w-full min-h-[56px]"
          >
            <Home className="w-5 h-5 mr-2" />
            Continue Shopping
          </Button>
        </div>
        
        {/* Support Message */}
        <Card className="p-4 bg-muted/50">
          <p className="text-sm text-center text-muted-foreground">
            Need help with your order? Visit our Help Center or contact support
          </p>
        </Card>
      </div>
    </div>
  );
}
