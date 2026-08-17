import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice, getDiscount } from '../../data/products';
import type { Product } from '../../types/product';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const discount = getDiscount(product);
  const displayPrice = product.salePrice || product.price;

  return (
    <article className="product-card">
      <Link className="product-media" to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
        <img src={product.thumbnail} alt={product.name} loading="lazy" />
        <img src={product.images[1] || product.thumbnail} alt="" loading="lazy" />
        {discount > 0 ? <span>{discount}% off</span> : null}
      </Link>
      <button className="wishlist-button" type="button" aria-label={`Add ${product.name} to wishlist`}>
        <Heart size={17} />
      </button>
      <div className="product-card-copy">
        <p>{product.subcategory}</p>
        <Link to={`/product/${product.slug}`}>{product.name}</Link>
        <div className="product-prices">
          <strong>{formatPrice(displayPrice)}</strong>
          {product.salePrice ? <s>{formatPrice(product.price)}</s> : null}
        </div>
      </div>
    </article>
  );
}
