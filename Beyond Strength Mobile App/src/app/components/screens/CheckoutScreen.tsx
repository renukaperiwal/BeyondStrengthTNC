import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Separator } from '@/app/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { ArrowLeft, CreditCard, Truck, Package } from 'lucide-react';
import { toast } from 'sonner';
import type { Order } from '@/types';

export function CheckoutScreen() {
  const { setCurrentScreen, user } = useApp();
  const { cartItems, cartTotal, clearCart, addOrder } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
  });
  
  const [cardInfo, setCardInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });
  
  if (cartItems.length === 0) {
    setCurrentScreen('cart');
    return null;
  }
  
  const subtotal = cartTotal;
  const shipping = 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  
  const isShippingValid = 
    shippingInfo.fullName &&
    shippingInfo.addressLine1 &&
    shippingInfo.city &&
    shippingInfo.state &&
    shippingInfo.zipCode;
    
  const isCardValid = 
    cardInfo.cardNumber.length >= 15 &&
    cardInfo.expiryDate &&
    cardInfo.cvv.length >= 3 &&
    cardInfo.cardName;
  
  const handlePlaceOrder = () => {
    if (!isShippingValid) {
      toast.error('Please complete shipping address');
      return;
    }
    
    if (paymentMethod === 'card' && !isCardValid) {
      toast.error('Please complete payment information');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const order: Order = {
        id: `order_${Date.now()}`,
        userId: user?.id || 'guest',
        items: [...cartItems],
        total,
        status: 'confirmed',
        shippingAddress: { ...shippingInfo },
        paymentMethod: paymentMethod === 'card' ? 'Credit Card' : 'PayPal',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      addOrder(order);
      clearCart();
      setIsProcessing(false);
      setCurrentScreen('order-confirmation');
    }, 2000);
  };
  
  return (
    <div className="pb-20 bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('cart')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-bold flex-1">Checkout</h1>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Shipping Address */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Truck className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Shipping Address</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={shippingInfo.fullName}
                onChange={(e) =>
                  setShippingInfo({ ...shippingInfo, fullName: e.target.value })
                }
                placeholder="John Doe"
                className="min-h-[48px]"
                disabled={isProcessing}
              />
            </div>
            
            <div>
              <Label htmlFor="addressLine1">Address Line 1</Label>
              <Input
                id="addressLine1"
                value={shippingInfo.addressLine1}
                onChange={(e) =>
                  setShippingInfo({ ...shippingInfo, addressLine1: e.target.value })
                }
                placeholder="123 Main Street"
                className="min-h-[48px]"
                disabled={isProcessing}
              />
            </div>
            
            <div>
              <Label htmlFor="addressLine2">Address Line 2 (Optional)</Label>
              <Input
                id="addressLine2"
                value={shippingInfo.addressLine2}
                onChange={(e) =>
                  setShippingInfo({ ...shippingInfo, addressLine2: e.target.value })
                }
                placeholder="Apt 4B"
                className="min-h-[48px]"
                disabled={isProcessing}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={shippingInfo.city}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, city: e.target.value })
                  }
                  placeholder="New York"
                  className="min-h-[48px]"
                  disabled={isProcessing}
                />
              </div>
              
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={shippingInfo.state}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, state: e.target.value })
                  }
                  placeholder="NY"
                  className="min-h-[48px]"
                  disabled={isProcessing}
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="zipCode">ZIP Code</Label>
              <Input
                id="zipCode"
                value={shippingInfo.zipCode}
                onChange={(e) =>
                  setShippingInfo({ ...shippingInfo, zipCode: e.target.value })
                }
                placeholder="10001"
                className="min-h-[48px]"
                disabled={isProcessing}
              />
            </div>
          </div>
        </Card>
        
        {/* Payment Method */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Payment Method</h2>
          </div>
          
          <RadioGroup
            value={paymentMethod}
            onValueChange={setPaymentMethod}
            disabled={isProcessing}
            className="space-y-3 mb-4"
          >
            <div className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
              <RadioGroupItem value="card" id="card" />
              <Label htmlFor="card" className="flex-1 cursor-pointer">
                Credit / Debit Card
              </Label>
            </div>
            <div className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
              <RadioGroupItem value="paypal" id="paypal" />
              <Label htmlFor="paypal" className="flex-1 cursor-pointer">
                PayPal (Simulated)
              </Label>
            </div>
          </RadioGroup>
          
          {paymentMethod === 'card' && (
            <div className="space-y-4 pt-4 border-t">
              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  value={cardInfo.cardNumber}
                  onChange={(e) =>
                    setCardInfo({ ...cardInfo, cardNumber: e.target.value })
                  }
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="min-h-[48px]"
                  disabled={isProcessing}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    value={cardInfo.expiryDate}
                    onChange={(e) =>
                      setCardInfo({ ...cardInfo, expiryDate: e.target.value })
                    }
                    placeholder="MM/YY"
                    maxLength={5}
                    className="min-h-[48px]"
                    disabled={isProcessing}
                  />
                </div>
                
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    value={cardInfo.cvv}
                    onChange={(e) =>
                      setCardInfo({ ...cardInfo, cvv: e.target.value })
                    }
                    placeholder="123"
                    maxLength={4}
                    type="password"
                    className="min-h-[48px]"
                    disabled={isProcessing}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  value={cardInfo.cardName}
                  onChange={(e) =>
                    setCardInfo({ ...cardInfo, cardName: e.target.value })
                  }
                  placeholder="John Doe"
                  className="min-h-[48px]"
                  disabled={isProcessing}
                />
              </div>
            </div>
          )}
          
          {paymentMethod === 'paypal' && (
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                You will be redirected to PayPal to complete your purchase.
                (This is a simulated payment for demo purposes)
              </p>
            </div>
          )}
        </Card>
        
        {/* Order Summary */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Order Summary</h2>
          </div>
          
          <div className="space-y-2 mb-4">
            {cartItems.map(item => (
              <div key={item.productId} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.product.name} × {item.quantity}
                </span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <Separator className="my-4" />
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex items-center justify-between mb-6">
            <span className="font-semibold text-lg">Total</span>
            <span className="font-semibold text-2xl">${total.toFixed(2)}</span>
          </div>
          
          <Button
            onClick={handlePlaceOrder}
            disabled={isProcessing || !isShippingValid || (paymentMethod === 'card' && !isCardValid)}
            className="w-full min-h-[56px] text-lg"
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </Button>
          
          <p className="text-xs text-center text-muted-foreground mt-3">
            This is a demo checkout. No real payment will be processed.
          </p>
        </Card>
      </div>
    </div>
  );
}