import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';
import { ArrowLeft, Package, ChevronRight, ShoppingBag } from 'lucide-react';

export function OrderHistoryScreen() {
  const { setCurrentScreen } = useApp();
  const { orders } = useCart();
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'default';
      case 'shipped':
        return 'secondary';
      case 'delivered':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'default';
    }
  };
  
  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };
  
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('marketplace-home')}
            className="min-w-[48px] min-h-[48px]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold">Order History</h1>
            <p className="text-sm text-muted-foreground">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'}
            </p>
          </div>
        </div>
      </div>
      
      {orders.length === 0 ? (
        <div className="p-6">
          <div className="text-center py-12">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">No orders yet</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Start shopping to see your orders here
            </p>
            <Button onClick={() => setCurrentScreen('marketplace-home')}>
              <ShoppingBag className="w-4 h-4 mr-2" />
              Browse Marketplace
            </Button>
          </div>
        </div>
      ) : (
        <div className="p-6 space-y-3">
          {orders.map(order => (
            <Card key={order.id} className="overflow-hidden">
              <div className="p-4">
                {/* Order Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-mono text-sm font-semibold mb-1">
                      {order.id}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <Badge variant={getStatusColor(order.status)}>
                    {getStatusLabel(order.status)}
                  </Badge>
                </div>
                
                {/* Order Items Preview */}
                <div className="space-y-2 mb-3">
                  {order.items.slice(0, 2).map(item => (
                    <div key={item.productId} className="flex gap-3">
                      <div className="w-12 h-12 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <div className="text-sm font-semibold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                  
                  {order.items.length > 2 && (
                    <p className="text-xs text-muted-foreground pl-15">
                      +{order.items.length - 2} more{' '}
                      {order.items.length - 2 === 1 ? 'item' : 'items'}
                    </p>
                  )}
                </div>
                
                <Separator className="my-3" />
                
                {/* Order Footer */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Total</p>
                    <p className="font-semibold text-lg">
                      ${order.total.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground mb-1">
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)}{' '}
                      items
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.paymentMethod}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Shipping Address */}
              <div className="px-4 py-3 bg-muted/50 border-t">
                <p className="text-xs text-muted-foreground mb-1">
                  Shipping to
                </p>
                <p className="text-sm font-medium">
                  {order.shippingAddress.fullName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {order.shippingAddress.addressLine1},{' '}
                  {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                  {order.shippingAddress.zipCode}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
