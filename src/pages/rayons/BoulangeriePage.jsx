import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_BOULANGERIE = [
  {
    id: 'baguette-tradition',
    name: "Baguette tradition",
    brand: "Boulangerie artisanale",
    price: 1.40,
    pricePerKg: '1,40€/pièce',
    badge: "Fraîche",
    badgeColor: '#D4934D',
    rating: 4.9,
    reviews: 678,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'baguette',
    weight: '1 pièce',
  },
  {
    id: 'pain-campagne',
    name: "Pain de campagne",
    brand: "Boulangerie artisanale",
    price: 3.20,
    pricePerKg: '6,40€/kg',
    badge: "Levain",
    badgeColor: '#D4934D',
    rating: 4.8,
    reviews: 523,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'baguette',
    weight: '500g',
  },
  {
    id: 'croissants',
    name: "Croissants pur beurre ×4",
    brand: "Boulangerie artisanale",
    price: 4.80,
    pricePerKg: '4,80€/lot',
    badge: "Pur beurre",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 812,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'baguette',
    weight: '×4',
  },
  {
    id: 'pain-chocolat',
    name: "Pains au chocolat ×4",
    brand: "Boulangerie artisanale",
    price: 5.20,
    pricePerKg: '5,20€/lot',
    badge: "Pur beurre",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 756,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'baguette',
    weight: '×4',
  },
  {
    id: 'brioche-tranchee',
    name: "Brioche tranchée",
    brand: "Boulangerie artisanale",
    price: 3.60,
    pricePerKg: '7,20€/kg',
    badge: "Moelleuse",
    badgeColor: '#FFD93D',
    rating: 4.7,
    reviews: 445,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'baguette',
    weight: '500g',
  },
  {
    id: 'pain-complet',
    name: "Pain complet aux céréales",
    brand: "Boulangerie artisanale",
    price: 2.80,
    pricePerKg: '5,60€/kg',
    badge: "Céréales",
    badgeColor: '#5DA158',
    rating: 4.6,
    reviews: 312,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'baguette',
    weight: '500g',
  },
  {
    id: 'baguette-cereales',
    name: "Baguette aux céréales",
    brand: "Boulangerie artisanale",
    price: 1.60,
    pricePerKg: '1,60€/pièce',
    badge: "Multigraines",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 389,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'baguette',
    weight: '1 pièce',
  },
  {
    id: 'pain-mie',
    name: "Pain de mie nature",
    brand: "Boulangerie artisanale",
    price: 2.40,
    pricePerKg: '4,80€/kg',
    badge: "Moelleux",
    badgeColor: '#FFD93D',
    rating: 4.5,
    reviews: 534,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'baguette',
    weight: '500g',
  },
  {
    id: 'mini-viennoiseries',
    name: "Mini viennoiseries ×12",
    brand: "Boulangerie artisanale",
    price: 6.50,
    pricePerKg: '6,50€/lot',
    badge: "Pur beurre",
    badgeColor: '#FFD93D',
    rating: 4.8,
    reviews: 623,
    palette: { bg: '#FFF3D6', accent: '#FFD93D' },
    glyph: 'baguette',
    weight: '×12',
  },
  {
    id: 'pain-seigle',
    name: "Pain de seigle",
    brand: "Boulangerie artisanale",
    price: 3.40,
    pricePerKg: '6,80€/kg',
    badge: "Tradition",
    badgeColor: '#D4934D',
    rating: 4.6,
    reviews: 267,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'baguette',
    weight: '500g',
  },
  {
    id: 'baguette-bio',
    name: "Baguette bio",
    brand: "Boulangerie artisanale",
    price: 1.80,
    pricePerKg: '1,80€/pièce',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 456,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'baguette',
    weight: '1 pièce',
  },
  {
    id: 'pain-epeautre',
    name: "Pain à l'épeautre",
    brand: "Boulangerie artisanale",
    price: 3.80,
    pricePerKg: '7,60€/kg',
    badge: "Artisanal",
    badgeColor: '#D4934D',
    rating: 4.8,
    reviews: 312,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'baguette',
    weight: '500g',
  }
];

function BoulangeriePage({ onAdd }) {
  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Boulangerie</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#FFF3D6] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🥖
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#D4934D] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Cuit chaque jour
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Boulangerie
              </h1>
              <p className="text-navy/60 mt-2">92 produits • Artisanal • Pur beurre</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Artisanal</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Pur beurre</div>
              <div className="text-[12px] text-navy/60">Viennoiseries</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Levain</div>
              <div className="text-[12px] text-navy/60">Pains traditionnels</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">2×/jour</div>
              <div className="text-[12px] text-navy/60">Livraisons fraîches</div>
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
              Pains
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Viennoiseries
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Brioches
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Pain de mie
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
              {PRODUCTS_BOULANGERIE.length} produits disponibles
            </h2>
            <select className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy">
              <option>Popularité</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS_BOULANGERIE.map((product) => (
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

      {/* Fraîchement cuit */}
      <section className="py-16 bg-[#FFF3D6]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Fraîchement cuit <span className="font-script font-normal text-[#D4934D]">chaque jour</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Notre boulanger artisan prépare chaque matin pains et viennoiseries avec des ingrédients de qualité.
                Farines sélectionnées, levain naturel et pur beurre pour des produits authentiques et savoureux.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#D4934D]" strokeWidth={3} />
                  <span className="text-navy">Cuisson artisanale deux fois par jour</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#D4934D]" strokeWidth={3} />
                  <span className="text-navy">Farines françaises et levain naturel</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#D4934D]" strokeWidth={3} />
                  <span className="text-navy">Viennoiseries pur beurre AOP</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥖</div>
                <div className="font-display font-bold text-navy text-lg">Baguettes</div>
                <div className="text-[13px] text-navy/60">Tradition & céréales</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥐</div>
                <div className="font-display font-bold text-navy text-lg">Viennoiseries</div>
                <div className="text-[13px] text-navy/60">Pur beurre</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍞</div>
                <div className="font-display font-bold text-navy text-lg">Pains spéciaux</div>
                <div className="text-[13px] text-navy/60">Levain naturel</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🧈</div>
                <div className="font-display font-bold text-navy text-lg">Brioches</div>
                <div className="text-[13px] text-navy/60">Moelleuses</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#D4934D] p-12 text-center">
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

export default BoulangeriePage;
