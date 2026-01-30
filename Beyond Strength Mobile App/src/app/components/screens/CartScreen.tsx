import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';
import { ArrowLeft, ShoppingCart, Plus, Minus, Trash2, Package } from 'lucide-react';
import { toast } from 'sonner';

export function CartScreen() {
  const { setCurrentScreen } = useApp();
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
  
  const handleUpdateQuantity = (productId: string, newQuantity: number, maxStock: number) => {
    if (newQuantity > maxStock) {
      toast.error(`Only ${maxStock} items available in stock`);
      return;
    }
    updateQuantity(productId, newQuantity);
  };
  
  const handleRemove = (productName: string, productId: string) => {
    removeFromCart(productId);
    toast.success(`${productName} removed from cart`);
  };
  
  const subtotal = cartTotal;
  const shipping = cartItems.length > 0 ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  
  return (
    <div className="pb-20 bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('marketplace-home')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-bold">Shopping Cart</h1>
            <p className="text-sm text-muted-foreground">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="p-6">
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-full bg-muted/30 flex items-center justify-center mb-4">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-2">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Start adding products to your cart
            </p>
            <Button onClick={() => setCurrentScreen('marketplace-home')}>
              Browse Marketplace
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="p-5 space-y-4">
            {cartItems.map(item => (
              <Card key={item.productId} className="overflow-hidden">
                <div className="flex gap-4 p-4">
                  <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted/30">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold line-clamp-2 mb-2">
                          {item.product.name}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {item.product.categoryName}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleRemove(item.product.name, item.productId)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(
                              item.productId,
                              item.quantity - 1,
                              item.product.stock
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="w-10 h-10 flex items-center justify-center hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <div className="min-w-[48px] text-center text-sm font-semibold">
                          {item.quantity}
                        </div>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(
                              item.productId,
                              item.quantity + 1,
                              item.product.stock
                            )
                          }
                          disabled={item.quantity >= item.product.stock}
                          className="w-10 h-10 flex items-center justify-center hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <span className="font-bold text-lg">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    
                    {item.quantity >= item.product.stock && (
                      <p className="text-xs text-warning mt-2">
                        Max quantity reached
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          {/* Price Summary */}
          <div className="p-5">
            <Card className="p-5 shadow-lg border-2">
              <h3 className="font-bold mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Tax (8%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>
              
              <Button
                onClick={() => setCurrentScreen('checkout')}
                className="w-full"
                size="lg"
              >
                Proceed to Checkout
              </Button>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}