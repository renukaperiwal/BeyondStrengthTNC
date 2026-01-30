import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ArrowLeft, Star, Heart, ShoppingCart, Plus, Minus, Package, Shield } from 'lucide-react';
import { toast } from 'sonner';

export function ProductDetailScreen() {
  const { setCurrentScreen } = useApp();
  const { selectedProduct, addToCart, wishlist, toggleWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  if (!selectedProduct) {
    setCurrentScreen('marketplace-home');
    return null;
  }
  
  const isInWishlist = wishlist.includes(selectedProduct.id);
  const isOutOfStock = selectedProduct.stock === 0;
  
  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(selectedProduct, quantity);
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart`);
  };
  
  const handleToggleWishlist = () => {
    toggleWishlist(selectedProduct.id);
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };
  
  const incrementQuantity = () => {
    if (quantity < selectedProduct.stock) {
      setQuantity(q => q + 1);
    }
  };
  
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };
  
  return (
    <div className="pb-36 bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('category-listing')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleToggleWishlist}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${isInWishlist ? 'fill-current text-red-500' : ''}`}
          />
        </Button>
      </div>
      
      {/* Image Carousel */}
      <div className="relative bg-muted/30">
        <div className="aspect-square overflow-hidden">
          <img
            src={selectedProduct.images[currentImageIndex]}
            alt={selectedProduct.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        {selectedProduct.images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {selectedProduct.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex
                    ? 'bg-white w-6'
                    : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
        
        {isOutOfStock && (
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="text-sm">
              Out of Stock
            </Badge>
          </div>
        )}
        
        {!isOutOfStock && selectedProduct.stock < 10 && (
          <div className="absolute top-4 right-4">
            <Badge variant="destructive" className="text-sm">
              Only {selectedProduct.stock} left
            </Badge>
          </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="p-6 space-y-6">
        {/* Title and Price */}
        <div>
          <Badge variant="secondary" className="mb-2">
            {selectedProduct.categoryName}
          </Badge>
          <h1 className="text-2xl font-semibold mb-2">{selectedProduct.name}</h1>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-semibold">
              ${selectedProduct.price.toFixed(2)}
            </span>
            <div className="flex items-center">
              <Star className="w-5 h-5 mr-1 fill-current text-yellow-500" />
              <span className="font-semibold">{selectedProduct.rating}</span>
              <span className="text-muted-foreground ml-1">
                ({selectedProduct.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>
        
        {/* Description */}
        <div>
          <h2 className="font-semibold mb-2">Product Description</h2>
          <p className="text-muted-foreground leading-relaxed">
            {selectedProduct.description}
          </p>
        </div>
        
        {/* Accessibility Notes */}
        {selectedProduct.accessibilityNotes && (
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold mb-1">Accessibility Features</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedProduct.accessibilityNotes}
                </p>
              </div>
            </div>
          </Card>
        )}
        
        {/* Stock Info */}
        <div className="flex items-center gap-2 text-sm">
          <Package className="w-4 h-4 text-muted-foreground" />
          {isOutOfStock ? (
            <span className="text-destructive">Out of stock</span>
          ) : selectedProduct.stock < 10 ? (
            <span className="text-orange-500">
              Low stock - only {selectedProduct.stock} remaining
            </span>
          ) : (
            <span className="text-green-600">In stock</span>
          )}
        </div>
        
        {/* Quantity Selector */}
        {!isOutOfStock && (
          <div>
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="min-w-[48px] min-h-[48px] rounded-r-none"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <div className="min-w-[60px] text-center font-semibold">
                  {quantity}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={incrementQuantity}
                  disabled={quantity >= selectedProduct.stock}
                  className="min-w-[48px] min-h-[48px] rounded-l-none"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                Max: {selectedProduct.stock}
              </span>
            </div>
          </div>
        )}
      </div>
      
      {/* Fixed Bottom Action */}
      <div className="fixed bottom-[88px] left-0 right-0 p-4 bg-card border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-20">
        <div className="max-w-md mx-auto flex gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={handleToggleWishlist}
            className="min-w-[56px] min-h-[56px] shrink-0"
            aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={`w-6 h-6 ${isInWishlist ? 'fill-current text-red-500' : ''}`}
            />
          </Button>
          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="flex-1 min-h-[56px] text-base font-semibold"
          >
            <ShoppingCart className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate">{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}