import { useState, useEffect } from 'react';
import Icon from './Icon';
import ProductGlyph from './ProductGlyph';

function ProductModal({ product, open, onClose, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('mam-wishlist') || '[]');
    setIsInWishlist(wishlist.some((item) => item.id === product?.id));
  }, [product?.id, open]);

  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('mam-wishlist') || '[]');

    if (isInWishlist) {
      const updated = wishlist.filter((item) => item.id !== product.id);
      localStorage.setItem('mam-wishlist', JSON.stringify(updated));
      setIsInWishlist(false);
    } else {
      const updated = [...wishlist, product];
      localStorage.setItem('mam-wishlist', JSON.stringify(updated));
      setIsInWishlist(true);
    }

    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAdd(product);
    }
    onClose();
  };

  if (!product) return null;

  // Generate some nutritional info (mock data)
  const nutritionalInfo = [
    { label: 'Énergie', value: '245 kJ / 58 kcal' },
    { label: 'Matières grasses', value: '0,2g', subItems: [{ label: 'dont acides gras saturés', value: '0,1g' }] },
    { label: 'Glucides', value: '12g', subItems: [{ label: 'dont sucres', value: '8g' }] },
    { label: 'Protéines', value: '1,2g' },
    { label: 'Sel', value: '0,01g' },
  ];

  const features = [
    { icon: 'check', text: 'Fraîcheur garantie', color: '#7CC576' },
    { icon: 'truck', text: 'Livraison en 2h', color: '#5BA8E5' },
    { icon: 'shield', text: 'Satisfait ou remboursé', color: '#FFD93D' },
    { icon: 'leaf', text: 'Production locale', color: '#5DA158' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Modal */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`bg-paper rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto transition-all duration-300 ${
            open ? 'scale-100' : 'scale-95'
          }`}
          style={{ boxShadow: '0 20px 60px rgba(15, 27, 61, 0.3)' }}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-paper/95 backdrop-blur-sm border-b border-line px-6 py-4 flex items-center justify-between">
            <div
              className="px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{ background: product.badgeColor, color: '#0F1B3D' }}
            >
              {product.badge}
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center transition-all hover-scale"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column - Image */}
              <div className="space-y-4">
                <div
                  className="aspect-square rounded-2xl flex items-center justify-center p-8"
                  style={{ background: product.palette.bg }}
                >
                  <div className="w-full h-full">
                    <ProductGlyph glyph={product.glyph} accent={product.palette.accent} />
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl border border-line p-3 flex items-center gap-2"
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: `${feature.color}20`, color: feature.color }}
                      >
                        <Icon name={feature.icon} size={14} />
                      </div>
                      <span className="text-[12px] text-navy/70 font-medium">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="space-y-6">
                {/* Brand & Name */}
                <div>
                  <div className="text-[11px] text-navy/50 uppercase tracking-wider mb-2">{product.brand}</div>
                  <h2 className="font-display font-bold text-navy text-3xl leading-tight mb-3">{product.name}</h2>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Icon
                          key={i}
                          name="star"
                          size={16}
                          className={i < Math.floor(product.rating) ? 'text-yellow' : 'text-navy/20'}
                          fill={i < Math.floor(product.rating) ? '#FFD93D' : 'none'}
                        />
                      ))}
                    </div>
                    <span className="text-[14px] text-navy/70 font-semibold tnum">{product.rating}</span>
                    <span className="text-[13px] text-navy/50">({product.reviews} avis)</span>
                  </div>
                </div>

                {/* Price */}
                <div className="bg-yellow/10 rounded-2xl border border-yellow/30 p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-[11px] text-navy/50 uppercase tracking-wider mb-1">Prix</div>
                      <div className="font-display font-bold text-navy text-4xl tnum">
                        {product.price.toFixed(2).replace('.', ',')}€
                      </div>
                      <div className="text-[13px] text-navy/60 mt-1">
                        {product.weight} · {product.pricePerKg}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-display font-bold text-navy text-lg mb-2">Description</h3>
                  <p className="text-[14px] text-navy/70 leading-relaxed">
                    {product.name} de qualité supérieure, sélectionné avec soin par nos équipes. Produit frais du jour,
                    livré directement depuis nos producteurs locaux partenaires. Conservation optimale garantie pour préserver
                    toutes les saveurs et qualités nutritionnelles.
                  </p>
                </div>

                {/* Nutritional Info */}
                <div>
                  <h3 className="font-display font-bold text-navy text-lg mb-3">Informations nutritionnelles</h3>
                  <div className="bg-white rounded-xl border border-line p-4 space-y-2">
                    <div className="text-[11px] text-navy/50 uppercase tracking-wider mb-2">Pour 100g</div>
                    {nutritionalInfo.map((info, i) => (
                      <div key={i}>
                        <div className="flex justify-between py-1.5 border-b border-line/50">
                          <span className="text-[13px] text-navy/70">{info.label}</span>
                          <span className="text-[13px] text-navy font-semibold tnum">{info.value}</span>
                        </div>
                        {info.subItems?.map((sub, j) => (
                          <div key={j} className="flex justify-between py-1 pl-4">
                            <span className="text-[12px] text-navy/50">{sub.label}</span>
                            <span className="text-[12px] text-navy/60 tnum">{sub.value}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conservation & Allergènes */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl border border-line p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="thermometer" size={16} className="text-navy/50" />
                      <h4 className="font-display font-bold text-navy text-sm">Conservation</h4>
                    </div>
                    <p className="text-[12px] text-navy/60">
                      À conserver entre +2°C et +6°C
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-line p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="alert-triangle" size={16} className="text-navy/50" />
                      <h4 className="font-display font-bold text-navy text-sm">Allergènes</h4>
                    </div>
                    <p className="text-[12px] text-navy/60">
                      Peut contenir des traces
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer - Actions */}
          <div className="sticky bottom-0 bg-white border-t border-line p-6">
            <div className="flex items-center gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center bg-paper border-2 border-navy rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center text-navy hover:text-yellow transition-colors"
                >
                  <Icon name="minus" size={16} strokeWidth={2.5} />
                </button>
                <span className="w-12 text-center text-[15px] font-bold text-navy tnum">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 flex items-center justify-center text-navy hover:text-yellow transition-colors"
                >
                  <Icon name="plus" size={16} strokeWidth={2.5} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-yellow py-3.5 text-[14px] font-bold inline-flex items-center justify-center gap-2 ripple"
              >
                <Icon name="cart" size={18} />
                Ajouter au panier · {(product.price * quantity).toFixed(2).replace('.', ',')}€
              </button>

              {/* Wishlist Button */}
              <button
                onClick={toggleWishlist}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border-2 ${
                  isInWishlist
                    ? 'bg-red-500 text-white border-red-500'
                    : 'bg-paper text-navy border-navy hover:bg-navy hover:text-white'
                }`}
                aria-label={isInWishlist ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              >
                <Icon name="heart" size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductModal;
