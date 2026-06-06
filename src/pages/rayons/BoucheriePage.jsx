import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import ProductGlyph from '../../components/ProductGlyph';

const PRODUCTS_BOUCHERIE = [
  {
    id: 'poulet-fermier',
    name: "Poulet fermier entier",
    brand: "Élevage du lagon",
    price: 12.90,
    pricePerKg: '8,60€/kg',
    badge: "Label Rouge",
    badgeColor: '#E94B5C',
    rating: 4.9,
    reviews: 342,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '1,5kg',
  },
  {
    id: 'boeuf-hache',
    name: "Bœuf haché 15% MG",
    brand: "Boucherie traditionnelle",
    price: 8.50,
    pricePerKg: '17,00€/kg',
    badge: "Fraîcheur",
    badgeColor: '#E94B5C',
    rating: 4.8,
    reviews: 456,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'cote-agneau',
    name: "Côtelettes d'agneau",
    brand: "Élevage du lagon",
    price: 16.80,
    pricePerKg: '21,00€/kg',
    badge: "Premium",
    badgeColor: '#FFD93D',
    rating: 4.7,
    reviews: 198,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '800g',
  },
  {
    id: 'merguez',
    name: "Merguez artisanales",
    brand: "Boucherie traditionnelle",
    price: 9.90,
    pricePerKg: '19,80€/kg',
    badge: "Fait maison",
    badgeColor: '#E94B5C',
    rating: 4.9,
    reviews: 523,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'escalope-poulet',
    name: "Escalopes de poulet",
    brand: "Élevage du lagon",
    price: 10.50,
    pricePerKg: '15,00€/kg',
    badge: "Traçabilité 100%",
    badgeColor: '#7CC576',
    rating: 4.8,
    reviews: 287,
    palette: { bg: '#FFF3D6', accent: '#E5A663' },
    glyph: 'tomato',
    weight: '700g',
  },
  {
    id: 'saucisses',
    name: "Saucisses de Toulouse",
    brand: "Boucherie traditionnelle",
    price: 7.20,
    pricePerKg: '14,40€/kg',
    badge: "Artisanal",
    badgeColor: '#E94B5C',
    rating: 4.6,
    reviews: 234,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'bavette-boeuf',
    name: "Bavette de bœuf",
    brand: "Boucherie traditionnelle",
    price: 18.50,
    pricePerKg: '23,12€/kg',
    badge: "Label Rouge",
    badgeColor: '#E94B5C',
    rating: 4.9,
    reviews: 312,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '800g',
  },
  {
    id: 'cuisse-poulet',
    name: "Cuisses de poulet",
    brand: "Élevage du lagon",
    price: 6.80,
    pricePerKg: '8,50€/kg',
    badge: "Label Rouge",
    badgeColor: '#E94B5C',
    rating: 4.7,
    reviews: 189,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '800g',
  },
  {
    id: 'brochettes',
    name: "Brochettes de bœuf",
    brand: "Boucherie traditionnelle",
    price: 11.90,
    pricePerKg: '23,80€/kg',
    badge: "Prêt à griller",
    badgeColor: '#FFD93D',
    rating: 4.8,
    reviews: 267,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'roti-porc',
    name: "Rôti de porc",
    brand: "Boucherie traditionnelle",
    price: 9.60,
    pricePerKg: '12,00€/kg',
    badge: "Fraîcheur",
    badgeColor: '#E94B5C',
    rating: 4.6,
    reviews: 156,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '800g',
  },
  {
    id: 'chipolatas',
    name: "Chipolatas",
    brand: "Boucherie traditionnelle",
    price: 6.50,
    pricePerKg: '13,00€/kg',
    badge: "Fait maison",
    badgeColor: '#E94B5C',
    rating: 4.5,
    reviews: 198,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '500g',
  },
  {
    id: 'gigot-agneau',
    name: "Gigot d'agneau",
    brand: "Élevage du lagon",
    price: 24.50,
    pricePerKg: '19,60€/kg',
    badge: "Premium",
    badgeColor: '#FFD93D',
    rating: 4.9,
    reviews: 223,
    palette: { bg: '#FFE5E5', accent: '#E94B5C' },
    glyph: 'tomato',
    weight: '1,25kg',
  }
];

function BoucheriePage({ onAdd }) {
  const [filtreActif, setFiltreActif] = useState('tous');
  const [triActif, setTriActif] = useState('popularite');

  const filtres = [
    { id: 'tous', label: 'Tous' },
    { id: 'boeuf', label: 'Bœuf' },
    { id: 'poulet', label: 'Poulet' },
    { id: 'agneau', label: 'Agneau' },
    { id: 'porc', label: 'Porc' },
    { id: 'label', label: 'Label Rouge' }
  ];

  // Filtrer les produits
  let produitsFiltres = PRODUCTS_BOUCHERIE.filter(product => {
    if (filtreActif === 'tous') return true;
    if (filtreActif === 'label') return product.badge === 'Label Rouge';
    if (filtreActif === 'boeuf') return product.name.toLowerCase().includes('bœuf') || product.name.toLowerCase().includes('boeuf') || product.name.toLowerCase().includes('bavette');
    if (filtreActif === 'poulet') return product.name.toLowerCase().includes('poulet');
    if (filtreActif === 'agneau') return product.name.toLowerCase().includes('agneau');
    if (filtreActif === 'porc') return product.name.toLowerCase().includes('porc');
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
            <span className="text-navy font-medium">Boucherie</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#FFE5E5] to-paper py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-6xl bg-white border border-line">
              🥩
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#E94B5C] text-white rounded-full px-3 py-1.5 text-[11px] font-bold mb-2">
                <Icon name="truck" size={12} /> Viande fraîche
              </div>
              <h1 className="font-display font-bold text-navy text-4xl md:text-5xl tracking-tight">
                Boucherie
              </h1>
              <p className="text-navy/60 mt-2">145 produits • Label Rouge • Éleveurs partenaires</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">Label Rouge</div>
              <div className="text-[12px] text-navy/60">Qualité certifiée</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Viande fraîche</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">100%</div>
              <div className="text-[12px] text-navy/60">Traçabilité garantie</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-line">
              <div className="text-2xl font-display font-bold text-navy">15+</div>
              <div className="text-[12px] text-navy/60">Éleveurs partenaires</div>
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

      {/* Nos éleveurs partenaires */}
      <section className="py-16 bg-[#FFE5E5]">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-4">
                Nos éleveurs <span className="font-script font-normal text-[#E94B5C]">partenaires</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Nous travaillons avec 15 éleveurs locaux certifiés Label Rouge pour vous garantir une viande de qualité supérieure.
                Traçabilité complète de l'élevage à votre assiette, respect du bien-être animal et alimentation naturelle.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#E94B5C]" strokeWidth={3} />
                  <span className="text-navy">Élevage en plein air et alimentation naturelle</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#E94B5C]" strokeWidth={3} />
                  <span className="text-navy">Traçabilité 100% de la ferme à l'assiette</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-[#E94B5C]" strokeWidth={3} />
                  <span className="text-navy">Découpe artisanale par nos bouchers experts</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🐔</div>
                <div className="font-display font-bold text-navy text-lg">Poulet</div>
                <div className="text-[13px] text-navy/60">Label Rouge</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🥩</div>
                <div className="font-display font-bold text-navy text-lg">Bœuf</div>
                <div className="text-[13px] text-navy/60">Race locale</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🐑</div>
                <div className="font-display font-bold text-navy text-lg">Agneau</div>
                <div className="text-[13px] text-navy/60">Élevage traditionnel</div>
              </div>
              <div className="card-pop p-6 bg-white text-center">
                <div className="text-4xl mb-2">🌭</div>
                <div className="font-display font-bold text-navy text-lg">Charcuterie</div>
                <div className="text-[13px] text-navy/60">Fait maison</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-[#E94B5C] p-12 text-center">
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

export default BoucheriePage;
