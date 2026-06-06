import { useState, useEffect } from 'react';
import Icon from './Icon';
import ProductGlyph from './ProductGlyph';
import ProductModal from './ProductModal';

function ProductCard({ product, onAdd, index = 0 }) {
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('mam-wishlist') || '[]');
    setIsInWishlist(wishlist.some((item) => item.id === product.id));
  }, [product.id]);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    const wishlist = JSON.parse(localStorage.getItem('mam-wishlist') || '[]');

    if (isInWishlist) {
      // Remove from wishlist
      const updated = wishlist.filter((item) => item.id !== product.id);
      localStorage.setItem('mam-wishlist', JSON.stringify(updated));
      setIsInWishlist(false);
    } else {
      // Add to wishlist
      const updated = [...wishlist, product];
      localStorage.setItem('mam-wishlist', JSON.stringify(updated));
      setIsInWishlist(true);
    }

    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAdd(product);
  };

  return (
    <>
      <article
        onClick={() => setShowModal(true)}
        className="card-soft overflow-hidden flex flex-col group stagger-item cursor-pointer"
        style={{ animationDelay: `${index * 50}ms` }}
      >
      <div className="relative aspect-square flex items-center justify-center" style={{ background: product.palette.bg }}>
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
          style={{ background: product.badgeColor, color: '#0F1B3D' }}
        >
          {product.badge}
        </div>
        <button
          onClick={toggleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all heartbeat-hover ${
            isInWishlist
              ? 'bg-red-500 text-white border-red-500'
              : 'bg-white text-navy hover:bg-navy hover:text-white border-line'
          }`}
          aria-label={isInWishlist ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Icon name="heart" size={14} fill={isInWishlist ? 'currentColor' : 'none'} />
        </button>
        <div className="w-3/4 h-3/4 transition-transform group-hover:scale-105">
          <ProductGlyph glyph={product.glyph} accent={product.palette.accent} />
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1 gap-1.5">
        <div className="text-[11px] text-navy/55 uppercase tracking-wider font-medium">{product.brand}</div>
        <h3 className="font-display font-semibold text-navy text-[16px] leading-tight">{product.name}</h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} name="star" size={12} className={i < Math.round(product.rating) ? 'text-yellow' : 'text-navy/15'} />
            ))}
          </div>
          <span className="text-[11px] text-navy/55">({product.reviews})</span>
        </div>
        <div className="flex items-end justify-between mt-auto pt-3">
          <div>
            <div className="font-display font-bold text-navy text-2xl tnum leading-none">
              {product.price.toFixed(2).replace('.', ',')}€
            </div>
            <div className="text-[11px] text-navy/50 mt-1">
              {product.weight} · {product.pricePerKg}
            </div>
          </div>
          <button
            onClick={handleAddToCart}
            className="btn-yellow w-10 h-10 flex items-center justify-center rounded-full ripple bounce-hover"
            aria-label="Ajouter au panier"
          >
            <Icon name="plus" size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      </article>

      <ProductModal
        product={product}
        open={showModal}
        onClose={() => setShowModal(false)}
        onAdd={onAdd}
      />
    </>
  );
}

export default ProductCard;
