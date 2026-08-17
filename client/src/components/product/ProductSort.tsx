import type { ProductSortOption } from '../../types/product';

type ProductSortProps = {
  value: ProductSortOption;
  onChange: (value: ProductSortOption) => void;
};

export function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <label className="product-sort">
      <span>Sort</span>
      <select value={value} onChange={(event) => onChange(event.target.value as ProductSortOption)}>
        <option value="featured">Featured</option>
        <option value="newest">New arrivals</option>
        <option value="price-low">Price low to high</option>
        <option value="price-high">Price high to low</option>
        <option value="discount">Best discount</option>
      </select>
    </label>
  );
}
