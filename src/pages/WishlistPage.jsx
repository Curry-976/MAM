import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductGlyph from '../components/ProductGlyph';
import ProductModal from '../components/ProductModal';

function WishlistPage({ onAdd }) {
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const loadWishlist = () => {
      const saved = localStorage.getItem('mam-wishlist');
      if (saved) {
        try {
          setWishlist(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to load wishlist:', e);
        }
      } else {
        setWishlist([]);
      }
    };

    loadWishlist();
    window.addEventListener('wishlist-updated', loadWishlist);

    return () => {
      window.removeEventListener('wishlist-updated', loadWishlist);
    };
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem('mam-wishlist', JSON.stringify(updated));
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const addAllToCart = () => {
    wishlist.forEach((item) => {
      onAdd(item);
    });
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-paper">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 via-pink-50 to-paper py-10 md:py-12 border-b-2 border-red-200 overflow-hidden">
        {/* Floating Hearts Background - Reduced */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-8">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 20}px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 2 + 4}s`,
              }}
            >
              ❤️
            </div>
          ))}
        </div>

        <div className="max-w-[1320px] mx-auto px-6 relative z-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-red-500/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-[12px] font-bold mb-3 border border-red-200">
                <Icon name="heart" size={14} className="text-red-500" fill="currentColor" />
                <span className="text-red-600">Ma liste de souhaits</span>
              </div>

              <h1 className="font-display font-bold text-navy text-3xl md:text-4xl tracking-tight mb-2">
                Mes produits{' '}
                <span className="relative inline-block text-red-500">
                  favoris
                  <svg className="absolute -bottom-1 left-0 w-full" height="8" viewBox="0 0 200 8" preserveAspectRatio="none">
                    <path d="M2 4 Q 50 1 100 4 T 198 4" stroke="#EF4444" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="text-navy/70 text-[14px] leading-relaxed">
                Tous vos produits favoris regroupés. <span className="font-semibold text-navy">Ajoutez-les au panier en un clic !</span>
              </p>
            </div>

            {wishlist.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={addAllToCart}
                  className="btn-yellow px-6 py-3 text-[14px] font-bold inline-flex items-center gap-2 ripple shadow-xl"
                >
                  <Icon name="cart" size={18} />
                  Tout ajouter
                </button>
              </div>
            )}
          </div>

          {/* Compact Stats */}
          {wishlist.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-white rounded-xl border border-red-100 p-3 hover:border-red-300 transition-all hover:shadow-md">
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon name="heart" size={14} className="text-red-500" fill="currentColor" />
                  <div className="font-display font-bold text-xl text-navy tnum">{wishlist.length}</div>
                </div>
                <div className="text-[10px] uppercase tracking-wider text-navy/60 font-bold">
                  {wishlist.length > 1 ? 'Produits' : 'Produit'}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-yellow/30 p-3 hover:border-yellow transition-all hover:shadow-md">
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon name="tag" size={14} className="text-yellow" />
                  <div className="font-display font-bold text-xl text-navy tnum">
                    {wishlist.reduce((sum, item) => sum + item.price, 0).toFixed(0)}€
                  </div>
                </div>
                <div className="text-[10px] uppercase tracking-wider text-navy/60 font-bold">Valeur</div>
              </div>

              <div className="bg-white rounded-xl border border-line p-3 hover:border-navy transition-all hover:shadow-md">
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon name="star" size={14} className="text-yellow" fill="currentColor" />
                  <div className="font-display font-bold text-xl text-navy">
                    {(wishlist.reduce((sum, item) => sum + item.rating, 0) / wishlist.length).toFixed(1)}
                  </div>
                </div>
                <div className="text-[10px] uppercase tracking-wider text-navy/60 font-bold">Note</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          {wishlist.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto rounded-full bg-yellow/20 flex items-center justify-center mb-6">
                <Icon name="heart" size={36} className="text-yellow" />
              </div>
              <h2 className="font-display font-bold text-navy text-2xl mb-3">Votre liste est vide</h2>
              <p className="text-[14px] text-navy/60 mb-8 max-w-md mx-auto">
                Parcourez notre catalogue et cliquez sur le cœur pour ajouter vos produits préférés à votre liste de souhaits.
              </p>
              <Link to="/" className="btn-yellow px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2 ripple">
                Découvrir le catalogue
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {wishlist.map((product, index) => (
                <article
                  key={product.id}
                  onClick={() => handleProductClick(product)}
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
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm z-10"
                      aria-label="Retirer des favoris"
                    >
                      <Icon name="heart" size={16} fill="currentColor" />
                    </button>
                    <div className="w-32 h-32 group-hover:scale-110 transition-transform duration-300">
                      <ProductGlyph glyph={product.glyph} accent={product.palette.accent} />
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[10px] text-navy/50 uppercase tracking-wider mb-1">{product.brand}</div>
                    <h3 className="font-display font-semibold text-navy text-[15px] leading-tight mb-1">{product.name}</h3>
                    <div className="text-[12px] text-navy/55 mb-2">{product.weight}</div>

                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Icon
                            key={i}
                            name="star"
                            size={12}
                            className={i < Math.floor(product.rating) ? 'text-yellow' : 'text-navy/20'}
                            fill={i < Math.floor(product.rating) ? '#FFD93D' : 'none'}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-navy/50 tnum">({product.reviews})</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2">
                      <div>
                        <div className="font-display font-bold text-navy text-[19px] tnum">
                          {product.price.toFixed(2).replace('.', ',')}€
                        </div>
                        <div className="text-[10px] text-navy/50 tnum">{product.pricePerKg}</div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdd(product);
                        }}
                        className="btn-navy px-4 py-2.5 text-[12px] font-bold inline-flex items-center gap-1.5 ripple"
                      >
                        <Icon name="plus" size={14} />
                        Ajouter
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Tips Section */}
      {wishlist.length > 0 && (
        <section className="py-12 bg-gradient-to-br from-navy/5 to-yellow/10 border-t border-line">
          <div className="max-w-[1320px] mx-auto px-6">
            <div className="bg-white rounded-3xl border border-line p-8 md:p-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow flex items-center justify-center shrink-0">
                  <Icon name="info" size={20} className="text-navy" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy text-xl mb-2">Astuce MAM</h3>
                  <p className="text-[14px] text-navy/70 leading-relaxed">
                    Votre liste de souhaits est sauvegardée localement sur votre appareil. Pour ne rien perdre, ajoutez vos produits
                    favoris au panier avant de changer de navigateur ou d'appareil. Connectez-vous pour synchroniser votre liste sur tous
                    vos appareils.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        open={showModal}
        onClose={handleModalClose}
        onAdd={onAdd}
      />
    </div>
  );
}

export default WishlistPage;
