import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductGlyph from '../components/ProductGlyph';
import { PROMOS } from '../data';
import { PRODUCTS_BY_CATEGORY } from '../data/products-by-category';

function PromosPage({ onAdd }) {
  // Sélection de produits en promo
  const promoProducts = [
    ...PRODUCTS_BY_CATEGORY.frais.slice(0, 2),
    ...PRODUCTS_BY_CATEGORY.boucherie.slice(0, 2),
    ...PRODUCTS_BY_CATEGORY.cremerie.slice(0, 2),
    ...PRODUCTS_BY_CATEGORY.bio.slice(0, 2),
  ];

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
            <span className="text-navy font-medium">Promos</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-yellow/20 to-paper py-16">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow border border-navy rounded-full px-4 py-2 text-[13px] font-bold text-navy mb-4">
            <Icon name="tag" size={16} />
            Offres limitées
          </div>
          <h1 className="font-display font-bold text-navy text-5xl md:text-6xl tracking-tight mb-4">
            Promos <span className="font-script font-normal">de la semaine</span>
          </h1>
          <p className="text-lg text-navy/70 max-w-2xl mx-auto">
            Profitez de nos meilleures offres sur une sélection de produits frais et de qualité
          </p>
        </div>
      </section>

      {/* Offres principales */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <h2 className="font-display font-bold text-navy text-3xl mb-8">Offres du moment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROMOS.map((p, i) => (
              <div key={i} className="card-pop p-7 h-full flex flex-col" style={{ background: p.bg }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-white border border-navy rounded-full text-[11px] font-bold uppercase tracking-wider">
                    {p.tag}
                  </span>
                  <Icon name="tag" size={20} className="text-navy" />
                </div>
                <h3 className="font-display font-bold text-navy text-3xl tracking-tight mb-2">{p.title}</h3>
                <p className="text-[14px] text-navy/70 mb-6">{p.subtitle}</p>
                <div className="mt-auto flex items-end justify-between">
                  {p.price !== null && (
                    <div>
                      <span className="font-display font-bold text-navy text-4xl tnum">{p.price.toFixed(2).replace('.', ',')}€</span>
                      {p.oldPrice && <span className="ml-2 text-navy/50 line-through tnum">{p.oldPrice.toFixed(2).replace('.', ',')}€</span>}
                    </div>
                  )}
                  {p.discount && <div className="font-display font-bold text-navy text-5xl tnum">{p.discount}</div>}
                  {p.code && (
                    <div className="font-mono font-bold text-navy text-2xl bg-white border-2 border-dashed border-navy px-3 py-1.5 rounded">
                      {p.code}
                    </div>
                  )}
                </div>
                <button className="btn-navy mt-5 px-5 py-3 text-[13px] font-semibold inline-flex items-center justify-center gap-2 self-start">
                  J'en profite <Icon name="arrow-right" size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produits en promotion */}
      <section className="py-16 bg-cream/30">
        <div className="max-w-[1320px] mx-auto px-6">
          <h2 className="font-display font-bold text-navy text-3xl mb-8">Produits en promotion</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {promoProducts.map((product) => (
              <article key={product.id} className="card-soft overflow-hidden flex flex-col group bg-white">
                <div className="relative aspect-square flex items-center justify-center" style={{ background: product.palette.bg }}>
                  <div className="absolute top-3 left-3 px-3 py-1.5 bg-[#E94B5C] rounded-full text-[11px] font-bold uppercase tracking-wider text-white">
                    -20%
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-navy hover:bg-navy hover:text-white transition flex items-center justify-center border border-line">
                    <Icon name="heart" size={14} />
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
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-navy text-2xl tnum leading-none">
                          {(product.price * 0.8).toFixed(2).replace('.', ',')}€
                        </span>
                        <span className="text-navy/50 line-through text-sm">{product.price.toFixed(2).replace('.', ',')}€</span>
                      </div>
                      <div className="text-[11px] text-navy/50 mt-1">{product.weight}</div>
                    </div>
                    <button
                      onClick={() => onAdd({ ...product, price: product.price * 0.8 })}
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
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-yellow p-12 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="font-display font-bold text-navy text-3xl mb-3">Nouvelles promos chaque semaine</h3>
            <p className="text-navy/70 mb-6 max-w-xl mx-auto">
              Inscrivez-vous à notre newsletter pour ne manquer aucune offre exceptionnelle
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="votre@email.fr"
                className="flex-1 px-5 py-3 rounded-full border-2 border-navy outline-none text-navy"
              />
              <button className="btn-navy px-6 py-3 text-[13px] font-bold whitespace-nowrap">S'inscrire</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PromosPage;
