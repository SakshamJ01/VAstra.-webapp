import { Heart, Minus, Plus, Truck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { formatPrice, getDiscount, getProductBySlug, products } from '../data/products';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [size, setSize] = useState(product?.sizes[0] || '');
  const [color, setColor] = useState(product?.colors[0] || '');
  const [quantity, setQuantity] = useState(1);

  const related = useMemo(() => {
    if (!product) return [];
    return products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <Container className="not-found-page">
        <h1>Product not found</h1>
        <p>This style may have moved or sold out.</p>
        <Link className="button button-dark" to="/collections">Back to Collections</Link>
      </Container>
    );
  }

  const discount = getDiscount(product);
  const displayPrice = product.salePrice || product.price;

  return (
    <main className="product-detail-page">
      <Container>
        <div className="product-detail-layout">
          <ProductGallery images={product.images} name={product.name} />
          <section className="product-info">
            <p className="eyebrow">{product.subcategory}</p>
            <h1>{product.name}</h1>
            <div className="detail-prices">
              <strong>{formatPrice(displayPrice)}</strong>
              {product.salePrice ? <s>{formatPrice(product.price)}</s> : null}
              {discount > 0 ? <span>{discount}% off</span> : null}
            </div>
            <p>{product.description}</p>

            <div className="selector-group">
              <div>
                <span>Color</span>
                <div className="filter-chips">
                  {product.colors.map((item) => (
                    <button className={color === item ? 'active' : ''} type="button" key={item} onClick={() => setColor(item)}>{item}</button>
                  ))}
                </div>
              </div>
              <div>
                <span>Size <a href="/size-guide">Size guide</a></span>
                <div className="filter-chips">
                  {product.sizes.map((item) => (
                    <button className={size === item ? 'active' : ''} type="button" key={item} onClick={() => setSize(item)}>{item}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="stock-row">
              <Truck size={18} />
              <span>{product.stock > 0 ? `In stock - ${product.stock} available` : 'Out of stock'}</span>
            </div>

            <div className="quantity-row">
              <span>Quantity</span>
              <div>
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={14} /></button>
                <strong>{quantity}</strong>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Plus size={14} /></button>
              </div>
            </div>

            <div className="detail-actions">
              <Button type="button">Add to Cart</Button>
              <Button type="button" variant="outline">Buy Now</Button>
              <button className="icon-button" type="button" aria-label="Add to wishlist"><Heart size={19} /></button>
            </div>

            <div className="delivery-check">
              <label htmlFor="pincode">Delivery/check availability</label>
              <div>
                <input id="pincode" inputMode="numeric" placeholder="Enter PIN code" />
                <button type="button">Check</button>
              </div>
            </div>

            <div className="product-accordions">
              <details open>
                <summary>Product details</summary>
                <p>Brand: {product.brand}. Category: {product.category}. Tags: {product.tags.join(', ')}.</p>
              </details>
              <details>
                <summary>Shipping information</summary>
                <p>Standard delivery usually ships in 3-6 business days for demo orders.</p>
              </details>
              <details>
                <summary>Returns</summary>
                <p>Eligible demo products can be returned within 7 days in unused condition.</p>
              </details>
            </div>
          </section>
        </div>

        <section className="related-products">
          <p className="eyebrow">YOU MAY ALSO LIKE</p>
          <h2>Related Products</h2>
          <ProductGrid products={related} />
        </section>
      </Container>
    </main>
  );
}
