import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_BIO = [
  {
    id: 'quinoa-bio',
    name: "Quinoa blanc bio",
    brand: "Jardin Bio",
    price: 5.80,
    pricePerKg: '11,60€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.8,
    reviews: 445,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'pasta',
    weight: '500g',
  },
  {
    id: 'lentilles-vertes-bio',
    name: "Lentilles vertes bio",
    brand: "Priméal",
    price: 4.20,
    pricePerKg: '4,20€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 378,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'miel-acacia-bio',
    name: "Miel d'acacia bio",
    brand: "Famille Mary",
    price: 8.90,
    pricePerKg: '25,42€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.9,
    reviews: 612,
    palette: { bg: '#FFF8E1', accent: '#FFD93D' },
    glyph: 'tomato',
    weight: '350g',
  },
  {
    id: 'compote-pomme-bio',
    name: "Compote pomme bio ×4",
    brand: "Andros",
    price: 3.60,
    pricePerKg: '3,60€/lot',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.6,
    reviews: 523,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'tomato',
    weight: '×4',
  },
  {
    id: 'pates-completes-bio',
    name: "Pâtes complètes bio",
    brand: "Barilla Bio",
    price: 3.20,
    pricePerKg: '6,40€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 467,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'pasta',
    weight: '500g',
  },
  {
    id: 'cereales-avoine-bio',
    name: "Flocons d'avoine bio",
    brand: "Bjorg",
    price: 4.80,
    pricePerKg: '4,80€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.8,
    reviews: 534,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'pasta',
    weight: '1kg',
  },
  {
    id: 'the-vert-bio',
    name: "Thé vert bio ×20",
    brand: "Éléphant",
    price: 4.50,
    pricePerKg: '4,50€/boîte',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 389,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'tomato',
    weight: '×20',
  },
  {
    id: 'huile-olive-bio',
    name: "Huile d'olive vierge extra bio",
    brand: "Terra Delyssa",
    price: 12.90,
    pricePerKg: '17,20€/L',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.9,
    reviews: 678,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '75cl',
  },
  {
    id: 'riz-complet-bio',
    name: "Riz complet bio",
    brand: "Uncle Ben's Bio",
    price: 4.60,
    pricePerKg: '4,60€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.6,
    reviews: 412,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'pasta',
    weight: '1kg',
  },
  {
    id: 'muesli-bio',
    name: "Muesli fruits & noix bio",
    brand: "Bjorg",
    price: 5.40,
    pricePerKg: '10,80€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.8,
    reviews: 556,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'pasta',
    weight: '500g',
  },
  {
    id: 'confiture-fraise-bio',
    name: "Confiture de fraises bio",
    brand: "Bonne Maman Bio",
    price: 4.90,
    pricePerKg: '14,00€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 489,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '350g',
  },
  {
    id: 'chocolat-noir-bio',
    name: "Chocolat noir 70% bio",
    brand: "Alter Eco",
    price: 3.80,
    pricePerKg: '38,00€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.9,
    reviews: 712,
    palette: { bg: '#FFF3D6', accent: '#D4934D' },
    glyph: 'tomato',
    weight: '100g',
  }
];

function BioPage({ onAdd }) {
  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Bio & Nature</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#E8F5DE] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🌱
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#5DA158] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Bio AB certifié
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Bio & Nature
              </h1>
              <p className="text-navy/60 mt-2">412 produits • Agriculture biologique • Certifié AB</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">400+</div>
              <div className="text-[12px] text-navy/60">Produits bio</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Certifié AB</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Bio</div>
              <div className="text-[12px] text-navy/60">Agriculture biologique</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">0</div>
              <div className="text-[12px] text-navy/60">Pesticides chimiques</div>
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
              Céréales & Graines
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Légumineuses
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Petit-déjeuner
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Huiles & Condiments
            </button>
            <button className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-navy border border-line hover:border-navy whitespace-nowrap">
              Boissons
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-2xl">
              {PRODUCTS_BIO.length} produits disponibles
            </h2>
            <select className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy">
              <option>Popularité</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS_BIO.map((product) => (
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

      {/* Agriculture biologique */}
      <section className="py-16 bg-[#E8F5DE]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Agriculture biologique <span className="font-script font-normal text-[#5DA158]">certifiée</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Tous nos produits bio sont certifiés Agriculture Biologique (AB) et issus d'une agriculture respectueuse
                de l'environnement. Sans pesticides chimiques, sans OGM, pour une alimentation plus saine et naturelle.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5DA158]" strokeWidth={3} />
                  <span className="text-navy">100% certifié Agriculture Biologique AB</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5DA158]" strokeWidth={3} />
                  <span className="text-navy">Sans pesticides chimiques ni OGM</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#5DA158]" strokeWidth={3} />
                  <span className="text-navy">Respect de l'environnement et biodiversité</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🌾</div>
                <div className="font-display font-bold text-navy text-lg">Céréales</div>
                <div className="text-[13px] text-navy/60">Complètes bio</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🫘</div>
                <div className="font-display font-bold text-navy text-lg">Légumineuses</div>
                <div className="text-[13px] text-navy/60">Riches en protéines</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍯</div>
                <div className="font-display font-bold text-navy text-lg">Miel</div>
                <div className="text-[13px] text-navy/60">Bio & local</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🫒</div>
                <div className="font-display font-bold text-navy text-lg">Huiles</div>
                <div className="text-[13px] text-navy/60">Vierges extra bio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#5DA158] p-12 text-center">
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

export default BioPage;
