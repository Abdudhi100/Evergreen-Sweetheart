import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  const categories = ['all', 'juice', 'smoothie', 'bowl', 'treat'] as const;

  const filterProducts = (category: typeof categories[number]) => {
    if (category === 'all') return products;
    return products.filter((p) => p.category === category);
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-gray-900">Our Premium Collection</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handcrafted with love, each product is made fresh daily using only the finest organic ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="juice">Juices</TabsTrigger>
            <TabsTrigger value="smoothie">Smoothies</TabsTrigger>
            <TabsTrigger value="bowl">Bowls</TabsTrigger>
            <TabsTrigger value="treat">Treats</TabsTrigger>
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filterProducts(category).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
