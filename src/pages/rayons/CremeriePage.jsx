import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_CREMERIE = [
  {
    id: 'lait-entier',
    name: "Lait entier frais",
    brand: "Laiterie de Mayotte",
    price: 2.80,
    pricePerKg: '2,80€/L',
    badge: "Lait frais",
    badgeColor: '#FFD93D',
    rating: 4.8,
    reviews: 412,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'milk',
    weight: '1L',
  },
  {
    id: 'camembert',
    name: "Camembert de Normandie",
    brand: "AOP",
    price: 4.50,
    pricePerKg: '18,00€/kg',
    badge: "AOP",
    badgeColor: '#E94B5C',
    rating: 4.9,
    reviews: 356,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'cheese',
    weight: '250g',
  },
  {
    id: 'yaourt-nature',
    name: "Yaourt nature x8",
    brand: "Laiterie de Mayotte",
    price: 3.20,
    pricePerKg: '3,20€/lot',
    badge: "Lait frais",
    badgeColor: '#FFD93D',
    rating: 4.7,
    reviews: 523,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'milk',
    weight: '×8',
  },
  {
    id: 'beurre-doux',
    name: "Beurre doux",
    brand: "Laiterie traditionnelle",
    price: 3.90,
    pricePerKg: '15,60€/kg',
    badge: "AOP",
    badgeColor: '#E94B5C',
    rating: 4.8,
    reviews: 289,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'cheese',
    weight: '250g',
  },
  {
    id: 'creme-fraiche',
    name: "Crème fraîche épaisse",
    brand: "Laiterie de Mayotte",
    price: 2.50,
    pricePerKg: '10,00€/L',
    badge: "Lait frais",
    badgeColor: '#FFD93D',
    rating: 4.6,
    reviews: 234,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'milk',
    weight: '25cl',
  },
  {
    id: 'oeufs-bio',
    name: "Œufs bio x6",
    brand: "Élevage local",
    price: 4.20,
    pricePerKg: '4,20€/boîte',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.9,
    reviews: 478,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'egg',
    weight: '×6',
  },
  {
    id: 'comte',
    name: "Comté 18 mois",
    brand: "AOP",
    price: 6.80,
    pricePerKg: '27,20€/kg',
    badge: "AOP",
    badgeColor: '#E94B5C',
    rating: 4.9,
    reviews: 412,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'cheese',
    weight: '250g',
  },
  {
    id: 'fromage-blanc',
    name: "Fromage blanc 3%",
    brand: "Laiterie de Mayotte",
    price: 2.90,
    pricePerKg: '5,80€/kg',
    badge: "Lait frais",
    badgeColor: '#FFD93D',
    rating: 4.7,
    reviews: 198,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'milk',
    weight: '500g',
  },
  {
    id: 'mozzarella',
    name: "Mozzarella di Bufala",
    brand: "Import italien",
    price: 4.90,
    pricePerKg: '19,60€/kg',
    badge: "DOP",
    badgeColor: '#E94B5C',
    rating: 4.8,
    reviews: 267,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'cheese',
    weight: '250g',
  },
  {
    id: 'yaourt-fruits',
    name: "Yaourts aux fruits x8",
    brand: "Laiterie de Mayotte",
    price: 3.80,
    pricePerKg: '3,80€/lot',
    badge: "Lait frais",
    badgeColor: '#FFD93D',
    rating: 4.6,
    reviews: 312,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'milk',
    weight: '×8',
  },
  {
    id: 'emmental',
    name: "Emmental râpé",
    brand: "Fromagerie",
    price: 3.60,
    pricePerKg: '18,00€/kg',
    badge: "AOP",
    badgeColor: '#E94B5C',
    rating: 4.5,
    reviews: 189,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'cheese',
    weight: '200g',
  },
  {
    id: 'chevre-buche',
    name: "Bûche de chèvre",
    brand: "Fromagerie artisanale",
    price: 5.20,
    pricePerKg: '20,80€/kg',
    badge: "Fermier",
    badgeColor: '#7CC576',
    rating: 4.8,
    reviews: 223,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'cheese',
    weight: '250g',
  }
];

function CremeriePage({ onAdd }) {
  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Crèmerie</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#FFF3D6] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🧀
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#FFD93D] text-navy rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Lait frais
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Crèmerie
              </h1>
              <p className="text-navy/60 mt-2">186 produits • AOP • Producteurs laitiers</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">AOP</div>
              <div className="text-[12px] text-navy/60">Fromages certifiés</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Lait frais</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">25+</div>
              <div className="text-[12px] text-navy/60">Producteurs laitiers</div>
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
              Fromages
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Lait & Crème
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Yaourts
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Œufs
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              AOP
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-2xl">
              {PRODUCTS_CREMERIE.length} produits disponibles
            </h2>
            <select className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy">
              <option>Popularité</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS_CREMERIE.map((product) => (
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

      {/* Producteurs laitiers */}
      <section className="py-16 bg-[#FFF3D6]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Nos producteurs <span className="font-script font-normal text-[#FFD93D]">laitiers</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Nous travaillons avec 25 producteurs laitiers locaux pour vous offrir du lait frais collecté quotidiennement.
                Nos fromages AOP sont sélectionnés chez les meilleurs affineurs pour garantir des saveurs authentiques.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#FFD93D]" strokeWidth={3} />
                  <span className="text-navy">Lait collecté chaque matin auprès des fermes</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#FFD93D]" strokeWidth={3} />
                  <span className="text-navy">Fromages AOP affinés par des maîtres fromagers</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#FFD93D]" strokeWidth={3} />
                  <span className="text-navy">Œufs de poules élevées en plein air</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥛</div>
                <div className="font-display font-bold text-navy text-lg">Lait frais</div>
                <div className="text-[13px] text-navy/60">Collecte quotidienne</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🧀</div>
                <div className="font-display font-bold text-navy text-lg">Fromages</div>
                <div className="text-[13px] text-navy/60">AOP & fermiers</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥚</div>
                <div className="font-display font-bold text-navy text-lg">Œufs</div>
                <div className="text-[13px] text-navy/60">Plein air bio</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🧈</div>
                <div className="font-display font-bold text-navy text-lg">Beurre</div>
                <div className="text-[13px] text-navy/60">AOP baratte</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#FFD93D] p-12 text-center">
            <h3 className="font-display font-bold text-navy text-3xl mb-4">Livraison gratuite dès 60€</h3>
            <p className="text-navy/90 mb-6">Commandez avant 18h, livraison le jour même</p>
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

export default CremeriePage;
