import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { ArrowLeft, Search, ShoppingCart, Star, Package, Heart } from 'lucide-react';
import { mockCategories, mockProducts } from '@/data/mockData';

export function MarketplaceHomeScreen() {
  const { setCurrentScreen } = useApp();
  const { setSelectedCategory, setSelectedProduct, cartItemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  
  const featuredProducts = mockProducts.filter(p => p.featured);
  const recentProducts = [...mockProducts]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 6);
  const popularProducts = [...mockProducts]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 6);
  
  const filteredCategories = searchQuery
    ? mockCategories.filter(cat =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockCategories;
    
  const filteredProducts = searchQuery
    ? mockProducts.filter(prod =>
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];
  
  const viewCategory = (category: typeof mockCategories[0]) => {
    setSelectedCategory(category);
    setCurrentScreen('category-listing');
  };
  
  const viewProduct = (product: typeof mockProducts[0]) => {
    setSelectedProduct(product);
    setCurrentScreen('product-detail');
  };
  
  return (
    <div className="pb-20 bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 pb-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('explore')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-bold flex-1">Marketplace</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('cart')}
            className="relative"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search products or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 rounded-xl"
          />
        </div>
      </div>
      
      <div className="p-5 space-y-8">
        {!searchQuery && (
          <>
            {/* Categories Grid */}
            <div>
              <h2 className="font-bold mb-4">Shop by Category</h2>
              <div className="grid grid-cols-2 gap-4">
                {mockCategories.map(category => (
                  <Card
                    key={category.id}
                    onClick={() => viewCategory(category)}
                    className="overflow-hidden cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all active:scale-[0.98] border-2"
                  >
                    <div className="h-32 overflow-hidden bg-muted/30">
                      <img
                        src={category.imageUrl}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold mb-1 line-clamp-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {category.productCount} products
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            
            {/* Featured Products */}
            {featuredProducts.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold">Featured Products</h2>
                </div>
                <div className="space-y-4">
                  {featuredProducts.map(product => (
                    <Card
                      key={product.id}
                      onClick={() => viewProduct(product)}
                      className="overflow-hidden cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-2"
                    >
                      <div className="flex gap-4">
                        <div className="w-28 h-28 flex-shrink-0 overflow-hidden bg-muted/30">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 py-3 pr-4 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-semibold line-clamp-2 flex-1">
                              {product.name}
                            </h3>
                          </div>
                          <Badge variant="secondary" className="text-xs mb-3">
                            {product.categoryName}
                          </Badge>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-lg text-primary">
                              ${product.price.toFixed(2)}
                            </span>
                            <div className="flex items-center text-sm">
                              <Star className="w-4 h-4 mr-1 fill-current text-yellow-500" />
                              <span className="font-semibold">{product.rating}</span>
                              <span className="text-muted-foreground ml-1">
                                ({product.reviewCount})
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {/* Recently Added */}
            <div>
              <h2 className="font-bold mb-4">Recently Added</h2>
              <div className="grid grid-cols-2 gap-4">
                {recentProducts.map(product => (
                  <Card
                    key={product.id}
                    onClick={() => viewProduct(product)}
                    className="overflow-hidden cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all active:scale-[0.98] border-2"
                  >
                    <div className="h-32 overflow-hidden bg-muted/30">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold mb-2 line-clamp-2 text-sm min-h-[40px]">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">
                          ${product.price.toFixed(2)}
                        </span>
                        <div className="flex items-center text-xs">
                          <Star className="w-3 h-3 mr-1 fill-current text-yellow-500" />
                          <span className="font-semibold">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            
            {/* Popular Products */}
            <div>
              <h2 className="font-bold mb-4">Popular Products</h2>
              <div className="grid grid-cols-2 gap-4">
                {popularProducts.map(product => (
                  <Card
                    key={product.id}
                    onClick={() => viewProduct(product)}
                    className="overflow-hidden cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all active:scale-[0.98] border-2"
                  >
                    <div className="h-32 overflow-hidden bg-muted/30">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold mb-2 line-clamp-2 text-sm min-h-[40px]">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">
                          ${product.price.toFixed(2)}
                        </span>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <span className="font-medium">{product.reviewCount} reviews</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}
        
        {/* Search Results */}
        {searchQuery && (
          <div>
            <h2 className="font-bold mb-4">
              Search Results for "{searchQuery}"
            </h2>
            
            {filteredCategories.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground mb-3">Categories</h3>
                <div className="space-y-3">
                  {filteredCategories.map(category => (
                    <Card
                      key={category.id}
                      onClick={() => viewCategory(category)}
                      className="p-4 cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-2"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-muted/30">
                          <img
                            src={category.imageUrl}
                            alt={category.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{category.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {category.productCount} products
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {filteredProducts.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3">Products</h3>
                <div className="space-y-4">
                  {filteredProducts.map(product => (
                    <Card
                      key={product.id}
                      onClick={() => viewProduct(product)}
                      className="overflow-hidden cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-2"
                    >
                      <div className="flex gap-4">
                        <div className="w-24 h-24 flex-shrink-0 overflow-hidden bg-muted/30">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 py-3 pr-4 min-w-0">
                          <h3 className="font-semibold mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs mb-3">
                            {product.categoryName}
                          </Badge>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-primary">
                              ${product.price.toFixed(2)}
                            </span>
                            <div className="flex items-center text-sm">
                              <Star className="w-4 h-4 mr-1 fill-current text-yellow-500" />
                              <span className="font-semibold">{product.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {filteredCategories.length === 0 && filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto rounded-full bg-muted/30 flex items-center justify-center mb-4">
                  <Package className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground font-medium">No results found</p>
                <p className="text-sm text-muted-foreground mt-1">Try searching with different keywords</p>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Quick Action */}
      <div className="fixed bottom-24 right-5">
        <Button
          onClick={() => setCurrentScreen('order-history')}
          className="rounded-full shadow-2xl"
          size="lg"
        >
          My Orders
        </Button>
      </div>
    </div>
  );
}