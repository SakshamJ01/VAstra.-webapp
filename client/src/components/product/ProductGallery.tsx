import { useState } from 'react';

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <img src={active} alt={name} />
      </div>
      <div className="product-gallery-thumbs">
        {images.map((image, index) => (
          <button className={active === image ? 'active' : ''} type="button" key={image} onClick={() => setActive(image)}>
            <img src={image} alt={`${name} view ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
