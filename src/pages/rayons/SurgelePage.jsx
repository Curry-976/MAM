import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_SURGELE = [
  {
    id: 'glace-vanille',
    name: "Crème glacée vanille",
    brand: "Häagen-Dazs",
    price: 5.90,
    pricePerKg: '11,80€/L',
    badge: "Premium",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 712,
    palette: { bg: '#E8F1FF', accent: '#5BA8E5' },
    glyph: 'tomato',
    weight: '500ml',
  },
  {
    id: 'legumes-surgeles',
    name: "Mélange de légumes",
    brand: "Picard",
    price: 3.80,
    pricePerKg: '3,80€/kg',
    badge: "Pratique",
    badgeColor: '#7CC576',
    rating: 4.6,
    reviews: 534,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'pizza-margherita',
    name: "Pizza Margherita",
    brand: "Buitoni",
    price: 4.50,
    pricePerKg: '11,25€/kg',
    badge: "Italienne",
    badgeColor: '#E94B5C',
    rating: 4.7,
    reviews: 823,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '400g',
  },
  {
    id: 'poisson-pane',
    name: "Filets de colin panés",
    brand: "Findus",
    price: 6.20,
    pricePerKg: '15,50€/kg',
    badge: "MSC",
    badgeColor: '#5BA8E5',
    rating: 4.5,
    reviews: 445,
    palette: { bg: '#E8F1FF', accent: '#5BA8E5' },
    glyph: 'tomato',
    weight: '400g',
  },
  {
    id: 'plat-lasagnes',
    name: "Lasagnes bolognaise",
    brand: "Picard",
    price: 7.80,
    pricePerKg: '7,80€/kg',
    badge: "Fait maison",
    badgeColor: '#E94B5C',
    rating: 4.8,
    reviews: 623,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'frites-classiques',
    name: "Frites classiques",
    brand: "McCain",
    price: 2.90,
    pricePerKg: '2,90€/kg',
    badge: "Croustillantes",
    badgeColor: '#FFD93D',
    rating: 4.7,
    reviews: 956,
    palette: { bg: '#FFF8E1', accent: '#FFD93D' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'glace-chocolat',
    name: "Crème glacée chocolat",
    brand: "Ben & Jerry's",
    price: 6.50,
    pricePerKg: '13,00€/L',
    badge: "Premium",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 867,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'tomato',
    weight: '500ml',
  },
  {
    id: 'epinards-surgeles',
    name: "Épinards hachés",
    brand: "Picard",
    price: 3.20,
    pricePerKg: '3,20€/kg',
    badge: "Naturel",
    badgeColor: '#7CC576',
    rating: 4.5,
    reviews: 312,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'pizza-4-fromages',
    name: "Pizza 4 fromages",
    brand: "Buitoni",
    price: 4.90,
    pricePerKg: '12,25€/kg',
    badge: "Gourmande",
    badgeColor: '#FFD93D',
    rating: 4.8,
    reviews: 734,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'tomato',
    weight: '400g',
  },
  {
    id: 'crevettes-decortiquees',
    name: "Crevettes décortiquées",
    brand: "Findus",
    price: 8.90,
    pricePerKg: '22,25€/kg',
    badge: "ASC",
    badgeColor: '#5BA8E5',
    rating: 4.7,
    reviews: 467,
    palette: { bg: '#E8F1FF', accent: '#5BA8E5' },
    glyph: 'tomato',
    weight: '400g',
  },
  {
    id: 'poulet-nuggets',
    name: "Nuggets de poulet",
    brand: "Delpeyrat",
    price: 5.60,
    pricePerKg: '11,20€/kg',
    badge: "Tendre",
    badgeColor: '#FFD93D',
    rating: 4.6,
    reviews: 589,
    palette: { bg: '#FFF8E1', accent: '#FFD93D' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'petits-pois-carottes',
    name: "Petits pois carottes",
    brand: "Bonduelle",
    price: 2.80,
    pricePerKg: '2,80€/kg',
    badge: "Classique",
    badgeColor: '#7CC576',
    rating: 4.5,
    reviews: 412,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '1kg',
  }
];

function SurgelePage({ onAdd }) {
  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Surgelés</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#E8F1FF] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🧊
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#5BA8E5] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Qualité préservée
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Surgelés
              </h1>
              <p className="text-navy/60 mt-2">287 produits • Pratique • Saveurs préservées</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">280+</div>
              <div className="text-[12px] text-navy/60">Références</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">-18°C</div>
              <div className="text-[12px] text-navy/60">Chaîne du froid</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Qualité préservée</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">2h</div>
              <div className="text-[12px] text-navy/60">Livraison isotherme</div>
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
              Glaces
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Légumes
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Pizzas
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Poisson
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Plats cuisinés
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-2xl">
              {PRODUCTS_SURGELE.length} produits disponibles
            </h2>
            <select className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy">
              <option>Popularité</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS_SURGELE.map((product) => (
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

      {/* Qualité préservée */}
      <section className="py-16 bg-[#E8F1FF]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Qualité <span className="font-script font-normal text-[#5BA8E5]">préservée</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Nos produits surgelés préservent toutes leurs qualités nutritionnelles et gustatives grâce à une surgélation
                rapide après récolte ou préparation. Une solution pratique pour toujours avoir des produits de qualité à portée de main.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5BA8E5]" strokeWidth={3} />
                  <span className="text-navy">Chaîne du froid garantie -18°C</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5BA8E5]" strokeWidth={3} />
                  <span className="text-navy">Vitamines et saveurs préservées</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5BA8E5]" strokeWidth={3} />
                  <span className="text-navy">Livraison en camion isotherme</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍦</div>
                <div className="font-display font-bold text-navy text-lg">Glaces</div>
                <div className="text-[13px] text-navy/60">Premium</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥦</div>
                <div className="font-display font-bold text-navy text-lg">Légumes</div>
                <div className="text-[13px] text-navy/60">Surgelés frais</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍕</div>
                <div className="font-display font-bold text-navy text-lg">Pizzas</div>
                <div className="text-[13px] text-navy/60">Italiennes</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🐟</div>
                <div className="font-display font-bold text-navy text-lg">Poisson</div>
                <div className="text-[13px] text-navy/60">MSC & ASC</div>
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

export default SurgelePage;
