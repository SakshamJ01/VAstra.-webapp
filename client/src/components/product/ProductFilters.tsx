import type { ProductFiltersState } from '../../types/product';

type ProductFiltersProps = {
  filters: ProductFiltersState;
  sizes: string[];
  colors: string[];
  onChange: (filters: ProductFiltersState) => void;
};

export function ProductFilters({ filters, sizes, colors, onChange }: ProductFiltersProps) {
  const toggle = (key: 'sizes' | 'colors', value: string) => {
    const exists = filters[key].includes(value);
    onChange({
      ...filters,
      [key]: exists ? filters[key].filter((item) => item !== value) : [...filters[key], value],
    });
  };

  return (
    <aside className="product-filters" aria-label="Product filters">
      <div>
        <h3>Category</h3>
        {['all', 'men', 'women', 'kids', 'home'].map((category) => (
          <label key={category}>
            <input
              type="radio"
              name="category"
              checked={filters.category === category}
              onChange={() => onChange({ ...filters, category })}
            />
            <span>{category}</span>
          </label>
        ))}
      </div>
      <div>
        <h3>Price</h3>
        <input
          type="range"
          min="1000"
          max="10000"
          step="500"
          value={filters.maxPrice}
          onChange={(event) => onChange({ ...filters, maxPrice: Number(event.target.value) })}
        />
        <p>Up to Rs. {filters.maxPrice.toLocaleString('en-IN')}</p>
      </div>
      <div>
        <h3>Size</h3>
        <div className="filter-chips">
          {sizes.map((size) => (
            <button className={filters.sizes.includes(size) ? 'active' : ''} type="button" key={size} onClick={() => toggle('sizes', size)}>
              {size}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3>Color</h3>
        <div className="filter-chips">
          {colors.map((color) => (
            <button className={filters.colors.includes(color) ? 'active' : ''} type="button" key={color} onClick={() => toggle('colors', color)}>
              {color}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
