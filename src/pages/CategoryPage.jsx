import { useParams, Link } from 'react-router-dom';
import { CATEGORIES } from '../data';
import { PRODUCTS_BY_CATEGORY } from '../data/products-by-category';
import Icon from '../components/Icon';
import ProductGlyph from '../components/ProductGlyph';

function CategoryPage({ onAdd }) {
  const { categoryId } = useParams();
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const products = PRODUCTS_BY_CATEGORY[categoryId] || [];

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display font-bold text-navy text-4xl mb-4">Catégorie introuvable</h1>
          <Link to="/" className="btn-yellow px-6 py-3 text-[14px] font-semibold inline-flex items-center gap-2">
            <Icon name="arrow-left" size={16} />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">
              Accueil
            </Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">{category.name}</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-paper to-cream py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-4">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-5xl"
              style={{ background: category.color + '22' }}
            >
              {category.emoji}
            </div>
            <div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">{category.name}</h1>
              <p className="text-navy/60 mt-2">{category.count} produits disponibles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-line sticky top-[73px] z-30">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-navy text-white border border-navy whitespace-nowrap">
              Tous les produits
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Bio AB
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Producteurs locaux
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Prix croissant
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Prix décroissant
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          {products.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto rounded-full bg-yellow/20 flex items-center justify-center mb-5">
                <span className="text-5xl">{category.emoji}</span>
              </div>
              <h2 className="font-display font-bold text-navy text-2xl mb-2">Aucun produit disponible</h2>
              <p className="text-navy/60 mb-6">Les produits de cette catégorie arrivent bientôt !</p>
              <Link to="/" className="btn-yellow px-6 py-3 text-[14px] font-semibold inline-flex items-center gap-2">
                <Icon name="arrow-left" size={16} />
                Retour à l'accueil
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-navy text-2xl">
                  {products.length} produit{products.length > 1 ? 's' : ''}
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {products.map((product) => (
                  <article key={product.id} className="card-soft overflow-hidden flex flex-col group">
                    {/* Image */}
                    <div className="relative aspect-square flex items-center justify-center" style={{ background: product.palette.bg }}>
                      <div
                        className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                        style={{ background: product.badgeColor, color: '#0F1B3D' }}
                      >
                        {product.badge}
                      </div>
                      <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-navy hover:bg-navy hover:text-white transition flex items-center justify-center border border-line">
                        <Icon name="heart" size={14} />
                      </button>
                      <div className="w-3/4 h-3/4 transition-transform group-hover:scale-105">
                        <ProductGlyph glyph={product.glyph} accent={product.palette.accent} />
                      </div>
                    </div>
                    {/* Info */}
                    <div className="p-4 flex flex-col flex-1 gap-1.5">
                      <div className="text-[11px] text-navy/55 uppercase tracking-wider font-medium">{product.brand}</div>
                      <h3 className="font-display font-semibold text-navy text-[16px] leading-tight">{product.name}</h3>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Icon
                              key={i}
                              name="star"
                              size={12}
                              className={i < Math.round(product.rating) ? 'text-yellow' : 'text-navy/15'}
                            />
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
                          onClick={() => onAdd(product)}
                          className="btn-yellow w-10 h-10 flex items-center justify-center rounded-full"
                          aria-label="Ajouter"
                        >
                          <Icon name="plus" size={18} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12 bg-yellow/10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-yellow p-8 text-center">
            <div className="text-4xl mb-4">{category.emoji}</div>
            <h3 className="font-display font-bold text-navy text-2xl mb-2">Livraison gratuite dès 60€</h3>
            <p className="text-navy/70 mb-6">Commandez avant 18h, livraison le jour même</p>
            <Link to="/" className="btn-navy px-6 py-3 text-[13px] font-bold inline-flex items-center gap-2">
              <Icon name="arrow-left" size={16} />
              Continuer mes courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CategoryPage;
