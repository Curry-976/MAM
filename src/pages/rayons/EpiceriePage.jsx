import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_EPICERIE = [
  {
    id: 'pates-spaghetti',
    name: "Spaghetti n°5",
    brand: "Barilla",
    price: 2.40,
    pricePerKg: '4,80€/kg',
    badge: "Classique",
    badgeColor: '#E5A663',
    rating: 4.7,
    reviews: 612,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'pasta',
    weight: '500g',
  },
  {
    id: 'riz-basmati',
    name: "Riz Basmati",
    brand: "Taureau Ailé",
    price: 4.50,
    pricePerKg: '4,50€/kg',
    badge: "Premium",
    badgeColor: '#FFD93D',
    rating: 4.8,
    reviews: 478,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'pasta',
    weight: '1kg',
  },
  {
    id: 'huile-olive',
    name: "Huile d'olive vierge extra",
    brand: "Puget",
    price: 8.90,
    pricePerKg: '11,86€/L',
    badge: "Vierge extra",
    badgeColor: '#7CC576',
    rating: 4.9,
    reviews: 523,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '75cl',
  },
  {
    id: 'farine-ble',
    name: "Farine de blé T45",
    brand: "Francine",
    price: 1.80,
    pricePerKg: '1,80€/kg',
    badge: "Pâtisserie",
    badgeColor: '#E5A663',
    rating: 4.6,
    reviews: 389,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'pasta',
    weight: '1kg',
  },
  {
    id: 'tomates-concassees',
    name: "Tomates concassées",
    brand: "Mutti",
    price: 2.20,
    pricePerKg: '5,50€/kg',
    badge: "Italien",
    badgeColor: '#E94B5C',
    rating: 4.8,
    reviews: 456,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '400g',
  },
  {
    id: 'sauce-soja',
    name: "Sauce soja sucrée",
    brand: "Kikkoman",
    price: 3.60,
    pricePerKg: '14,40€/L',
    badge: "Authentique",
    badgeColor: '#E5A663',
    rating: 4.7,
    reviews: 312,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'tomato',
    weight: '25cl',
  },
  {
    id: 'epices-curry',
    name: "Curry de Madras",
    brand: "Ducros",
    price: 4.20,
    pricePerKg: '84,00€/kg',
    badge: "Épices",
    badgeColor: '#FF9533',
    rating: 4.6,
    reviews: 234,
    palette: { bg: '#FFEAD0', accent: '#FF9533' },
    glyph: 'tomato',
    weight: '50g',
  },
  {
    id: 'pates-penne',
    name: "Penne Rigate",
    brand: "Barilla",
    price: 2.50,
    pricePerKg: '5,00€/kg',
    badge: "Italien",
    badgeColor: '#E5A663',
    rating: 4.7,
    reviews: 467,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'pasta',
    weight: '500g',
  },
  {
    id: 'riz-complet',
    name: "Riz complet bio",
    brand: "Uncle Ben's",
    price: 3.80,
    pricePerKg: '3,80€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.5,
    reviews: 289,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'pasta',
    weight: '1kg',
  },
  {
    id: 'conserve-thon',
    name: "Thon au naturel",
    brand: "Saupiquet",
    price: 4.90,
    pricePerKg: '32,66€/kg',
    badge: "MSC",
    badgeColor: '#5BA8E5',
    rating: 4.8,
    reviews: 534,
    palette: { bg: '#E8F1FF', accent: '#5BA8E5' },
    glyph: 'tomato',
    weight: '150g',
  },
  {
    id: 'miel-acacia',
    name: "Miel d'acacia",
    brand: "Lune de Miel",
    price: 6.50,
    pricePerKg: '18,57€/kg',
    badge: "Récolte",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 412,
    palette: { bg: '#FFF8E1', accent: '#FFD93D' },
    glyph: 'tomato',
    weight: '350g',
  },
  {
    id: 'vinaigre-balsamique',
    name: "Vinaigre balsamique",
    brand: "Maille",
    price: 5.40,
    pricePerKg: '10,80€/L',
    badge: "Modène",
    badgeColor: '#E5A663',
    rating: 4.7,
    reviews: 267,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'tomato',
    weight: '50cl',
  }
];

function EpiceriePage({ onAdd }) {
  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Épicerie sèche</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#FFF8E1] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🌾
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#E5A663] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Livraison rapide
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Épicerie sèche
              </h1>
              <p className="text-navy/60 mt-2">532 produits • Marques premium • Épicerie fine</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">500+</div>
              <div className="text-[12px] text-navy/60">Références</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Bio</div>
              <div className="text-[12px] text-navy/60">Gamme complète</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Premium</div>
              <div className="text-[12px] text-navy/60">Épicerie fine</div>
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
              Pâtes & Riz
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Huiles & Vinaigres
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Conserves
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Épices
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Bio
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-2xl">
              {PRODUCTS_EPICERIE.length} produits disponibles
            </h2>
            <select className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy">
              <option>Popularité</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS_EPICERIE.map((product) => (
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

      {/* Épicerie fine */}
      <section className="py-16 bg-[#FFF8E1]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Produits d'<span className="font-script font-normal text-[#E5A663]">épicerie fine</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Découvrez notre sélection de produits d'épicerie fine : huiles d'olive premium, vinaigres balsamiques,
                épices rares et condiments du monde entier. Des ingrédients de qualité pour sublimer vos recettes.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#E5A663]" strokeWidth={3} />
                  <span className="text-navy">Huiles et vinaigres d'exception</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#E5A663]" strokeWidth={3} />
                  <span className="text-navy">Épices du monde entier</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#E5A663]" strokeWidth={3} />
                  <span className="text-navy">Conserves et produits artisanaux</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍝</div>
                <div className="font-display font-bold text-navy text-lg">Pâtes</div>
                <div className="text-[13px] text-navy/60">Italiennes</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🌾</div>
                <div className="font-display font-bold text-navy text-lg">Riz</div>
                <div className="text-[13px] text-navy/60">Basmati & complet</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🫒</div>
                <div className="font-display font-bold text-navy text-lg">Huiles</div>
                <div className="text-[13px] text-navy/60">Vierges extra</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🌶️</div>
                <div className="font-display font-bold text-navy text-lg">Épices</div>
                <div className="text-[13px] text-navy/60">Du monde</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#E5A663] p-12 text-center">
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

export default EpiceriePage;
