import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useCart } from '@/context/CartContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ArrowLeft, Star, Package, Grid3x3, List } from 'lucide-react';
import { mockProducts } from '@/data/mockData';

export function CategoryListingScreen() {
  const { setCurrentScreen } = useApp();
  const { selectedCategory, setSelectedProduct } = useCart();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  if (!selectedCategory) {
    setCurrentScreen('marketplace-home');
    return null;
  }
  
  const categoryProducts = mockProducts.filter(
    p => p.categoryId === selectedCategory.id
  );
  
  const viewProduct = (product: typeof mockProducts[0]) => {
    setSelectedProduct(product);
    setCurrentScreen('product-detail');
  };
  
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('marketplace-home')}
            className="min-w-[48px] min-h-[48px]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold">{selectedCategory.name}</h1>
            <p className="text-sm text-muted-foreground">
              {categoryProducts.length} products
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('grid')}
              className="min-w-[48px] min-h-[48px]"
            >
              <Grid3x3 className="w-5 h-5" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('list')}
              className="min-w-[48px] min-h-[48px]"
            >
              <List className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground">
          {selectedCategory.description}
        </p>
      </div>
      
      {/* Products */}
      <div className="p-6">
        {categoryProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No products in this category yet</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 gap-3">
                {categoryProducts.map(product => (
                  <Card
                    key={product.id}
                    onClick={() => viewProduct(product)}
                    className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="relative">
                      <div className="h-40 overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {product.stock < 10 && product.stock > 0 && (
                        <Badge
                          variant="destructive"
                          className="absolute top-2 right-2 text-xs"
                        >
                          Low Stock
                        </Badge>
                      )}
                      {product.stock === 0 && (
                        <Badge
                          variant="secondary"
                          className="absolute top-2 right-2 text-xs"
                        >
                          Out of Stock
                        </Badge>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold mb-2 line-clamp-2 min-h-[2.5rem]">
                        {product.name}
                      </h3>
                      <div className="flex items-center text-xs mb-2">
                        <Star className="w-3 h-3 mr-1 fill-current text-yellow-500" />
                        <span>{product.rating}</span>
                        <span className="text-muted-foreground ml-1">
                          ({product.reviewCount})
                        </span>
                      </div>
                      <div className="font-semibold text-lg">
                        ${product.price.toFixed(2)}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {categoryProducts.map(product => (
                  <Card
                    key={product.id}
                    onClick={() => viewProduct(product)}
                    className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-4">
                      <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        {product.stock < 10 && product.stock > 0 && (
                          <Badge
                            variant="destructive"
                            className="absolute top-2 left-2 text-xs"
                          >
                            Low Stock
                          </Badge>
                        )}
                        {product.stock === 0 && (
                          <Badge
                            variant="secondary"
                            className="absolute top-2 left-2 text-xs"
                          >
                            Out of Stock
                          </Badge>
                        )}
                      </div>
                      <div className="flex-1 py-3 pr-4 min-w-0">
                        <h3 className="font-semibold mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm">
                            <Star className="w-4 h-4 mr-1 fill-current text-yellow-500" />
                            <span>{product.rating}</span>
                            <span className="text-muted-foreground ml-1">
                              ({product.reviewCount})
                            </span>
                          </div>
                          <span className="font-semibold text-lg">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
