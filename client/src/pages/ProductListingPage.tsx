import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductFilters } from '../components/product/ProductFilters';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductSearch } from '../components/product/ProductSearch';
import { ProductSort } from '../components/product/ProductSort';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { productApi } from '../services/api';
import type { Product, ProductCategory, ProductFiltersState, ProductSortOption } from '../types/product';

type ProductListingPageProps = {
  initialCategory?: ProductCategory | 'all';
  title?: string;
};

const defaultFilters: ProductFiltersState = {
  query: '',
  category: 'all',
  maxPrice: 10000,
  sizes: [],
  colors: [],
};

export function ProductListingPage({ initialCategory = 'all', title = 'Collections' }: ProductListingPageProps) {
  const { slug } = useParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [sort, setSort] = useState<ProductSortOption>('featured');
  const [filters, setFilters] = useState<ProductFiltersState>({
    ...defaultFilters,
    category: initialCategory,
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load all products once to populate colors/sizes filters
  useEffect(() => {
    productApi.getProducts().then(setAllProducts).catch(() => {});
  }, []);

  // Load filtered products dynamically
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await productApi.getProducts(filters, sort);
        if (active) {
          setProducts(data);
        }
      } catch (err) {
        if (active) {
          setError('Unable to load products.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [filters, sort]);

  const availableSizes = useMemo(() => Array.from(new Set(allProducts.flatMap((product) => product.sizes))).sort(), [allProducts]);
  const availableColors = useMemo(() => Array.from(new Set(allProducts.flatMap((product) => product.colors))).sort(), [allProducts]);
  const collectionTitle = slug ? slug.split('-').map((word) => word[0]?.toUpperCase() + word.slice(1)).join(' ') : title;

  const listedProducts = useMemo(() => {
    if (!slug) return products;
    return products.filter((product) => product.tags.includes(slug.replace(/-/g, ' ')) || product.tags.includes(slug) || product.featured);
  }, [products, slug]);

  const visibleProducts = listedProducts.slice(0, visibleCount);

  return (
    <main>
      <section className="shop-hero">
        <Container>
          <p className="eyebrow">SHOP VASTRA</p>
          <h1>{collectionTitle}</h1>
          <p>Find everyday essentials, festive signatures, and thoughtful pieces for the whole family.</p>
        </Container>
      </section>

      <section className="shop-section">
        <Container>
          <div className="shop-toolbar">
            <ProductSearch value={filters.query} onChange={(query) => setFilters({ ...filters, query })} />
            <button className="filter-toggle" type="button" onClick={() => setFiltersOpen(true)}>
              <SlidersHorizontal size={17} /> Filters
            </button>
            <ProductSort value={sort} onChange={setSort} />
          </div>

          <div className="shop-layout">
            <div className="desktop-filters">
              <ProductFilters filters={filters} sizes={availableSizes} colors={availableColors} onChange={setFilters} />
            </div>

            <div>
              <div className="product-count">
                <span>{listedProducts.length} products</span>
              </div>
              {loading ? (
                <div className="empty-state">
                  <h3>Loading products...</h3>
                  <p>Fetching the latest catalog details.</p>
                </div>
              ) : error ? (
                <div className="empty-state">
                  <h3>{error}</h3>
                  <p>Please try refreshing the page.</p>
                </div>
              ) : (
                <ProductGrid products={visibleProducts} />
              )}
              {!loading && !error && visibleCount < listedProducts.length ? (
                <div className="load-more">
                  <Button type="button" variant="outline" onClick={() => setVisibleCount((count) => count + 4)}>
                    Load More
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {filtersOpen ? (
        <div className="mobile-filter-panel" role="dialog" aria-modal="true" aria-label="Product filters">
          <div>
            <strong>Filters</strong>
            <button className="icon-button" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}>
              <X size={19} />
            </button>
          </div>
          <ProductFilters filters={filters} sizes={availableSizes} colors={availableColors} onChange={setFilters} />
          <Button type="button" onClick={() => setFiltersOpen(false)}>View Products</Button>
        </div>
      ) : null}
    </main>
  );
}
