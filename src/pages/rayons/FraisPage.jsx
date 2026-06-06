import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_FRAIS = [
  {
    id: 'tomates',
    name: "Tomates anciennes",
    brand: "Producteur local",
    price: 4.20,
    pricePerKg: '4,20€/kg',
    badge: "Frais du jour",
    badgeColor: '#7CC576',
    rating: 4.8,
    reviews: 234,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'avocat',
    name: "Avocats Hass mûrs",
    brand: "Import responsable",
    price: 3.50,
    pricePerKg: '7,00€/kg',
    badge: "Prêt à manger",
    badgeColor: '#7CC576',
    rating: 4.5,
    reviews: 156,
    palette: { bg: '#E8F5DE', accent: '#5DA158' },
    glyph: 'avocado',
    weight: '×2',
  },
  {
    id: 'pommes',
    name: "Pommes Pink Lady",
    brand: "Verger de Mayotte",
    price: 3.80,
    pricePerKg: '3,80€/kg',
    badge: "Local",
    badgeColor: '#7CC576',
    rating: 4.7,
    reviews: 189,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'bananes',
    name: "Bananes bio",
    brand: "Producteur local",
    price: 2.50,
    pricePerKg: '2,50€/kg',
    badge: "Bio AB",
    badgeColor: '#5DA158',
    rating: 4.6,
    reviews: 312,
    palette: { bg: '#FFF8E1', accent: '#E5A663' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'carottes',
    name: "Carottes nouvelles",
    brand: "Maraîcher du coin",
    price: 2.20,
    pricePerKg: '2,20€/kg',
    badge: "Frais du jour",
    badgeColor: '#7CC576',
    rating: 4.8,
    reviews: 145,
    palette: { bg: '#FFE5E5', accent: '#FF9533' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'salade',
    name: "Salade verte fraîche",
    brand: "Producteur local",
    price: 1.80,
    pricePerKg: '1,80€/pièce',
    badge: "Frais du jour",
    badgeColor: '#7CC576',
    rating: 4.5,
    reviews: 98,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '1 pièce',
  },
  {
    id: 'courgettes',
    name: "Courgettes longues",
    brand: "Maraîcher du coin",
    price: 2.80,
    pricePerKg: '2,80€/kg',
    badge: "Local",
    badgeColor: '#7CC576',
    rating: 4.6,
    reviews: 112,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'mangues',
    name: "Mangues de Combani",
    brand: "Verger tropical",
    price: 4.50,
    pricePerKg: '4,50€/kg',
    badge: "Spécialité locale",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 267,
    palette: { bg: '#FFEAD0', accent: '#FF9533' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'ananas',
    name: "Ananas Victoria",
    brand: "Producteur local",
    price: 3.20,
    pricePerKg: '3,20€/pièce',
    badge: "Extra sucré",
    badgeColor: '#FFD93D',
    rating: 4.8,
    reviews: 189,
    palette: { bg: '#FFEAD0', accent: '#FF9533' },
    glyph: 'tomato',
    weight: '1 pièce',
  },
  {
    id: 'oignons',
    name: "Oignons rouges",
    brand: "Maraîcher local",
    price: 1.90,
    pricePerKg: '1,90€/kg',
    badge: "Local",
    badgeColor: '#7CC576',
    rating: 4.4,
    reviews: 87,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '1kg',
  },
  {
    id: 'citrons',
    name: "Citrons jaunes",
    brand: "Verger de Mayotte",
    price: 2.40,
    pricePerKg: '2,40€/kg',
    badge: "Sans traitement",
    badgeColor: '#5DA158',
    rating: 4.7,
    reviews: 134,
    palette: { bg: '#FFF8E1', accent: '#FFD93D' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'concombres',
    name: "Concombres",
    brand: "Maraîcher du coin",
    price: 1.60,
    pricePerKg: '1,60€/kg',
    badge: "Frais",
    badgeColor: '#7CC576',
    rating: 4.5,
    reviews: 98,
    palette: { bg: '#E8F5DE', accent: '#7CC576' },
    glyph: 'tomato',
    weight: '1kg',
  }
];

function FraisPage({ onAdd }) {
  const [filtreActif, setFiltreActif] = useState('tous');
  const [triActif, setTriActif] = useState('popularite');

  const filtres = [
    { id: 'tous', label: 'Tous' },
    { id: 'legumes', label: 'Légumes' },
    { id: 'fruits', label: 'Fruits' },
    { id: 'bio', label: 'Bio AB' },
    { id: 'local', label: 'Producteurs locaux' },
    { id: 'exotique', label: 'Fruits exotiques' }
  ];

  // Filtrer les produits
  let produitsFiltres = PRODUCTS_FRAIS.filter(product => {
    if (filtreActif === 'tous') return true;
    if (filtreActif === 'bio') return product.badge === 'Bio AB';
    if (filtreActif === 'local') return product.badge === 'Local' || product.badge === 'Frais du jour';
    if (filtreActif === 'exotique') return ['mangues', 'ananas'].includes(product.id);
    if (filtreActif === 'legumes') return ['tomates', 'carottes', 'salade', 'courgettes', 'oignons', 'concombres'].includes(product.id);
    if (filtreActif === 'fruits') return ['avocat', 'pommes', 'bananes', 'mangues', 'ananas', 'citrons'].includes(product.id);
    return true;
  });

  // Trier les produits
  if (triActif === 'prix-asc') {
    produitsFiltres = [...produitsFiltres].sort((a, b) => a.price - b.price);
  } else if (triActif === 'prix-desc') {
    produitsFiltres = [...produitsFiltres].sort((a, b) => b.price - a.price);
  } else if (triActif === 'nouveautes') {
    produitsFiltres = [...produitsFiltres].reverse();
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Fruits & Légumes</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#E8F5DE] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🥬
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#7CC576] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Frais du jour
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Fruits & Légumes
              </h1>
              <p className="text-navy/60 mt-2">248 produits frais • Livrés en 2h • Producteurs locaux</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">120+</div>
              <div className="text-[12px] text-navy/60">Producteurs partenaires</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">85%</div>
              <div className="text-[12px] text-navy/60">Production locale</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Fraîcheur garantie</div>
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
            {filtres.map((filtre, index) => (
              <button
                key={filtre.id}
                onClick={() => setFiltreActif(filtre.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold border whitespace-nowrap transition-all stagger-item hover-scale ${
                  filtreActif === filtre.id
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white text-navy border-line hover:border-navy'
                }`}
                style={{animationDelay: `${index * 30}ms`}}
              >
                {filtre.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-2xl">
              {produitsFiltres.length} produit{produitsFiltres.length > 1 ? 's' : ''} disponible{produitsFiltres.length > 1 ? 's' : ''}
            </h2>
            <select
              value={triActif}
              onChange={(e) => setTriActif(e.target.value)}
              className="px-4 py-2 rounded-full border border-line text-[13px] font-semibold outline-none focus:border-navy"
            >
              <option value="popularite">Popularité</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
              <option value="nouveautes">Nouveautés</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {produitsFiltres.map((product, index) => (
              <article key={product.id} className="card-soft overflow-hidden flex flex-col group stagger-item" style={{animationDelay: `${index * 40}ms`}}>
                <div className="relative aspect-square flex items-center justify-center" style={{ background: product.palette.bg }}>
                  <div
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={{ background: product.badgeColor, color: '#0F1B3D' }}
                  >
                    {product.badge}
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-navy hover:bg-navy hover:text-white transition flex items-center justify-center border border-line heartbeat-hover">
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
                      className="btn-yellow w-10 h-10 flex items-center justify-center rounded-full ripple bounce-hover"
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

      {/* Engagement local */}
      <section className="py-16 bg-[#E8F5DE]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Direct producteurs <span className="font-script font-normal text-[#7CC576]">de Mayotte</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Tous nos fruits et légumes proviennent de nos 85 producteurs partenaires répartis sur toute l'île.
                De Kawéni à Combani, nous sélectionnons chaque matin les meilleurs produits pour garantir une fraîcheur optimale.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#7CC576]" strokeWidth={3} />
                  <span className="text-navy">Cueilli le matin, livré le jour même</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#7CC576]" strokeWidth={3} />
                  <span className="text-navy">Rémunération juste des producteurs</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#7CC576]" strokeWidth={3} />
                  <span className="text-navy">Circuits courts, empreinte carbone réduite</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥭</div>
                <div className="font-display font-bold text-navy text-lg">Mangues</div>
                <div className="text-[13px] text-navy/60">Spécialité locale</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍌</div>
                <div className="font-display font-bold text-navy text-lg">Bananes</div>
                <div className="text-[13px] text-navy/60">Production bio</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥕</div>
                <div className="font-display font-bold text-navy text-lg">Légumes</div>
                <div className="text-[13px] text-navy/60">Fraîcheur garantie</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🍍</div>
                <div className="font-display font-bold text-navy text-lg">Ananas</div>
                <div className="text-[13px] text-navy/60">Extra sucré</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#7CC576] p-12 text-center">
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

export default FraisPage;
