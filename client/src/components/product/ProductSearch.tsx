import { Search } from 'lucide-react';

type ProductSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <label className="product-search">
      <Search size={17} aria-hidden="true" />
      <span className="sr-only">Search products</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search kurtas, sarees, home..." />
    </label>
  );
}
