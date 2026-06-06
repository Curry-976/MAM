import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_BOISSONS = [
  {
    id: 'jus-orange',
    name: "Jus d'orange pressé",
    brand: "Tropicana",
    price: 4.20,
    pricePerKg: '4,20€/L',
    badge: "100% pur jus",
    badgeColor: '#FF9533',
    rating: 4.8,
    reviews: 534,
    palette: { bg: '#FFEAD0', accent: '#FF9533' },
    glyph: 'juice',
    weight: '1L',
  },
  {
    id: 'eau-minerale',
    name: "Eau minérale naturelle ×6",
    brand: "Évian",
    price: 3.90,
    pricePerKg: '0,65€/L',
    badge: "Naturelle",
    badgeColor: '#5BA8E5',
    rating: 4.7,
    reviews: 812,
    palette: { bg: '#E8F1FF', accent: '#5BA8E5' },
    glyph: 'juice',
    weight: '6×1L',
  },
  {
    id: 'cafe-grains',
    name: "Café en grains arabica",
    brand: "Carte Noire",
    price: 7.80,
    pricePerKg: '15,60€/kg',
    badge: "Arabica",
    badgeColor: '#D4934D',
    rating: 4.9,
    reviews: 623,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'juice',
    weight: '500g',
  },
  {
    id: 'the-vert',
    name: "Thé vert bio ×20",
    brand: "Lipton",
    price: 3.50,
    pricePerKg: '3,50€/boîte',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.6,
    reviews: 445,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'juice',
    weight: '×20',
  },
  {
    id: 'coca-cola',
    name: "Coca-Cola ×6",
    brand: "Coca-Cola",
    price: 5.40,
    pricePerKg: '3,60€/L',
    badge: "Pack",
    badgeColor: '#E94B5C',
    rating: 4.7,
    reviews: 956,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'juice',
    weight: '6×33cl',
  },
  {
    id: 'sirop-grenadine',
    name: "Sirop de grenadine",
    brand: "Teisseire",
    price: 4.60,
    pricePerKg: '6,13€/L',
    badge: "Concentré",
    badgeColor: '#E94B5C',
    rating: 4.5,
    reviews: 378,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'juice',
    weight: '75cl',
  },
  {
    id: 'jus-pomme',
    name: "Jus de pomme bio",
    brand: "Andros",
    price: 3.80,
    pricePerKg: '3,80€/L',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 467,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'juice',
    weight: '1L',
  },
  {
    id: 'eau-gazeuse',
    name: "Eau gazeuse Perrier ×6",
    brand: "Perrier",
    price: 4.20,
    pricePerKg: '0,70€/L',
    badge: "Gazeuse",
    badgeColor: '#5BA8E5',
    rating: 4.6,
    reviews: 523,
    palette: { bg: '#E8F1FF', accent: '#5BA8E5' },
    glyph: 'juice',
    weight: '6×1L',
  },
  {
    id: 'chocolat-chaud',
    name: "Chocolat en poudre",
    brand: "Nesquik",
    price: 5.90,
    pricePerKg: '7,86€/kg',
    badge: "Instant",
    badgeColor: '#D4934D',
    rating: 4.8,
    reviews: 712,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'juice',
    weight: '750g',
  },
  {
    id: 'the-earl-grey',
    name: "Thé Earl Grey ×25",
    brand: "Twinings",
    price: 4.20,
    pricePerKg: '4,20€/boîte',
    badge: "Premium",
    badgeColor: '#D4934D',
    rating: 4.7,
    reviews: 389,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'juice',
    weight: '×25',
  },
  {
    id: 'jus-ananas',
    name: "Jus d'ananas tropical",
    brand: "Tropicana",
    price: 3.60,
    pricePerKg: '3,60€/L',
    badge: "100% pur jus",
    badgeColor: '#FFD93D',
    rating: 4.6,
    reviews: 412,
    palette: { bg: '#FFEAD0', accent: '#FFD93D' },
    glyph: 'juice',
    weight: '1L',
  },
  {
    id: 'cafe-moulu',
    name: "Café moulu corsé",
    brand: "L'Or",
    price: 6.40,
    pricePerKg: '12,80€/kg',
    badge: "Corsé",
    badgeColor: '#D4934D',
    rating: 4.8,
    reviews: 567,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'juice',
    weight: '500g',
  }
];

function BoissonsPage({ onAdd }) {
  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Boissons</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#E8F1FF] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🍷
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#5BA8E5] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Livraison rapide
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Boissons
              </h1>
              <p className="text-navy/60 mt-2">324 produits • Cafés premium • Jus naturels</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">300+</div>
              <div className="text-[12px] text-navy/60">Références</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100% pur jus</div>
              <div className="text-[12px] text-navy/60">Jus de fruits</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Arabica</div>
              <div className="text-[12px] text-navy/60">Cafés premium</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">2h</div>
              <div className="text-[12px] text-navy/60">Livraison express</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="bg-white border-b border-line sticky top-[73px] z-30">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-navy text-white border border-navy whitespace-nowrap">
              Tous
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Jus de fruits
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Eau
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Café & Thé
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Sodas
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Sirops
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-2xl">
              {PRODUCTS_BOISSONS.length} produits disponibles
            </h2>
            <select className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy">
              <option>Popularité</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS_BOISSONS.map((product) => (
              <article key={product.id} className="card-soft overflow-hidden flex flex-col group">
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
        </div>
      </section>

      {/* Des producteurs aux cafés */}
      <section className="py-16 bg-[#E8F1FF]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Des producteurs <span className="font-script font-normal text-[#5BA8E5]">aux cafés</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Notre sélection de boissons allie qualité et diversité : jus de fruits 100% pur jus, cafés arabica
                d'exception, thés premium et eaux minérales. De quoi satisfaire toutes les envies à tout moment de la journée.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5BA8E5]" strokeWidth={3} />
                  <span className="text-navy">Jus de fruits 100% pur jus sans sucres ajoutés</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5BA8E5]" strokeWidth={3} />
                  <span className="text-navy">Cafés arabica torréfiés artisanalement</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5BA8E5]" strokeWidth={3} />
                  <span className="text-navy">Thés bio et infusions naturelles</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🧃</div>
                <div className="font-display font-bold text-navy text-lg">Jus</div>
                <div className="text-[13px] text-navy/60">100% pur jus</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">💧</div>
                <div className="font-display font-bold text-navy text-lg">Eau</div>
                <div className="text-[13px] text-navy/60">Minérale & gazeuse</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">☕</div>
                <div className="font-display font-bold text-navy text-lg">Café</div>
                <div className="text-[13px] text-navy/60">Arabica premium</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍵</div>
                <div className="font-display font-bold text-navy text-lg">Thé</div>
                <div className="text-[13px] text-navy/60">Bio & premium</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#5BA8E5] p-12 text-center">
            <h3 className="font-display font-bold text-white text-3xl mb-4">Livraison gratuite dès 60€</h3>
            <p className="text-white/90 mb-6">Commandez avant 18h, livraison le jour même</p>
            <Link to="/" className="btn-navy px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2">
              <Icon name="arrow-left" size={16} />
              Continuer mes courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BoissonsPage;
