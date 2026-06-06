import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const RECETTES = [
  {
    id: 1,
    title: "Salade de tomates anciennes",
    category: "Entrée",
    time: "15 min",
    difficulty: "Facile",
    persons: 4,
    image: "🥗",
    ingredients: ["Tomates anciennes", "Huile d'olive", "Basilic", "Mozzarella"],
    color: '#FFE5E5'
  },
  {
    id: 2,
    title: "Poulet rôti aux herbes",
    category: "Plat",
    time: "1h30",
    difficulty: "Moyen",
    persons: 6,
    image: "🍗",
    ingredients: ["Poulet fermier", "Herbes de Provence", "Pommes de terre", "Beurre"],
    color: '#FFF3D6'
  },
  {
    id: 3,
    title: "Pâtes carbonara maison",
    category: "Plat",
    time: "25 min",
    difficulty: "Facile",
    persons: 4,
    image: "🍝",
    ingredients: ["Pâtes", "Œufs", "Parmesan", "Lardons"],
    color: '#FFF8E1'
  },
  {
    id: 4,
    title: "Tarte aux légumes bio",
    category: "Plat",
    time: "45 min",
    difficulty: "Moyen",
    persons: 6,
    image: "🥧",
    ingredients: ["Pâte feuilletée", "Légumes bio", "Fromage", "Œufs"],
    color: '#E8F5DE'
  },
  {
    id: 5,
    title: "Smoothie avocat-banane",
    category: "Boisson",
    time: "5 min",
    difficulty: "Facile",
    persons: 2,
    image: "🥤",
    ingredients: ["Avocat", "Banane", "Lait", "Miel"],
    color: '#E8F5DE'
  },
  {
    id: 6,
    title: "Pain perdu brioche",
    category: "Dessert",
    time: "20 min",
    difficulty: "Facile",
    persons: 4,
    image: "🍞",
    ingredients: ["Brioche", "Œufs", "Lait", "Sucre"],
    color: '#FFF3D6'
  }
];

function RecettesPage() {
  const [filtreActif, setFiltreActif] = useState('toutes');

  const filtres = [
    { id: 'toutes', label: 'Toutes' },
    { id: 'Entrée', label: 'Entrées' },
    { id: 'Plat', label: 'Plats' },
    { id: 'Dessert', label: 'Desserts' },
    { id: 'rapide', label: 'Rapide (<30min)' }
  ];

  const recettesFiltrees = RECETTES.filter(recette => {
    if (filtreActif === 'toutes') return true;
    if (filtreActif === 'rapide') return parseInt(recette.time) < 30;
    return recette.category === filtreActif;
  });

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
            <span className="text-navy font-medium">Recettes</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-cream to-paper py-16">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-navy rounded-full px-4 py-2 text-[13px] font-bold text-navy mb-4">
            <Icon name="sparkles" size={16} />
            Inspirations cuisine
          </div>
          <h1 className="font-display font-bold text-navy text-5xl md:text-6xl tracking-tight mb-4">
            Nos <span className="font-script font-normal">recettes</span>
          </h1>
          <p className="text-lg text-navy/70 max-w-2xl mx-auto">
            Des idées simples et savoureuses avec nos produits frais
          </p>
        </div>
      </section>

      {/* Filtres */}
      <section className="bg-white border-b border-line sticky top-[73px] z-30">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-3 overflow-x-auto">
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

      {/* Grille de recettes */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="mb-6">
            <h2 className="font-display font-semibold text-navy text-xl">
              {recettesFiltrees.length} recette{recettesFiltrees.length > 1 ? 's' : ''} {filtreActif !== 'toutes' && `· ${filtres.find(f => f.id === filtreActif)?.label}`}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recettesFiltrees.map((recette, index) => (
              <article key={recette.id} className="card-soft overflow-hidden group cursor-pointer stagger-item tilt-hover" style={{animationDelay: `${index * 50}ms`}}>
                <div
                  className="h-48 flex items-center justify-center text-7xl relative"
                  style={{ background: recette.color }}
                >
                  <span className="group-hover:scale-110 transition-transform">{recette.image}</span>
                  <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 border border-navy rounded-full text-[11px] font-bold uppercase tracking-wider">
                    {recette.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-navy text-xl mb-3">{recette.title}</h3>

                  <div className="flex items-center gap-4 mb-4 text-[13px] text-navy/70">
                    <div className="flex items-center gap-1.5">
                      <Icon name="clock" size={14} />
                      <span>{recette.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Icon name="user" size={14} />
                      <span>{recette.persons} pers.</span>
                    </div>
                    <div className="px-2 py-1 bg-navy/5 rounded text-[11px] font-semibold">
                      {recette.difficulty}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-[11px] uppercase tracking-wider text-navy/50 font-semibold mb-2">Ingrédients</div>
                    <div className="flex flex-wrap gap-2">
                      {recette.ingredients.map((ing, i) => (
                        <span key={i} className="text-[12px] px-2 py-1 bg-cream rounded-full text-navy">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="btn-outline w-full py-2.5 text-[13px] font-semibold flex items-center justify-center gap-2 ripple hover-scale">
                    Voir la recette <Icon name="arrow-right" size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Ingrédients */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-4xl mb-4">
            Tous les ingrédients en <span className="text-yellow">un clic</span>
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Ajoutez tous les ingrédients d'une recette directement dans votre panier
          </p>
          <Link to="/" className="btn-yellow px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2">
            <Icon name="cart" size={16} />
            Faire mes courses
          </Link>
        </div>
      </section>
    </div>
  );
}

export default RecettesPage;
