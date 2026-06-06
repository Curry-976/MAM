import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

function AboutPage() {
  const valeurs = [
    {
      icon: '🌱',
      title: 'Local & Durable',
      description: '120 producteurs locaux partenaires, circuits courts privilégiés'
    },
    {
      icon: '⚡',
      title: 'Rapidité',
      description: 'Livraison en 2h chrono, fraîcheur garantie'
    },
    {
      icon: '💚',
      title: 'Qualité',
      description: 'Sélection rigoureuse, produits frais du jour'
    },
    {
      icon: '🤝',
      title: 'Proximité',
      description: 'Service client réactif, à l\'écoute de vos besoins'
    }
  ];

  const equipe = [
    { nom: 'Sarah M.', role: 'Fondatrice & CEO', emoji: '👩‍💼' },
    { nom: 'Ahmed K.', role: 'Chef des opérations', emoji: '👨‍💻' },
    { nom: 'Fatima R.', role: 'Responsable qualité', emoji: '👩‍🔬' },
    { nom: 'Jean-Louis B.', role: 'Relations producteurs', emoji: '👨‍🌾' }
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
            <span className="text-navy font-medium">À propos</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-yellow/20 to-paper py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display font-bold text-navy text-5xl md:text-6xl tracking-tight mb-6">
              L'histoire de <span className="text-yellow">MAM</span>
            </h1>
            <p className="text-xl text-navy/70 leading-relaxed">
              Maison d'Alimentation Moderne : le supermarché en ligne pensé pour celles et ceux qui aiment manger bien,
              vite et juste.
            </p>
          </div>
        </div>
      </section>

      {/* Notre histoire */}
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display font-bold text-navy text-4xl mb-6">
                Née à Mayotte, <span className="font-script font-normal">pour Mayotte</span>
              </h2>
              <div className="space-y-4 text-navy/70 leading-relaxed">
                <p>
                  <strong className="text-navy">MAM est née en 2024</strong> d'une conviction simple : faire ses courses
                  ne devrait pas être une corvée, mais un plaisir. À Mayotte, où les déplacements peuvent être compliqués
                  et les files d'attente longues, nous avons imaginé une solution différente.
                </p>
                <p>
                  Notre mission ? <strong className="text-navy">Rapprocher les Mahorais des bons produits locaux</strong>,
                  tout en leur faisant gagner un temps précieux. Chaque matin, nos équipes sélectionnent les meilleurs
                  produits frais chez nos 120 producteurs partenaires.
                </p>
                <p>
                  Aujourd'hui, <strong className="text-navy">plus de 12 400 familles</strong> nous font confiance pour
                  leurs courses quotidiennes. Notre engagement : livrer en 2h chrono, avec le sourire.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-pop p-6 bg-yellow">
                <div className="text-4xl font-display font-bold text-navy mb-2">2024</div>
                <div className="text-[13px] text-navy/70">Année de création</div>
              </div>
              <div className="card-pop p-6 bg-cream">
                <div className="text-4xl font-display font-bold text-navy mb-2">2 000+</div>
                <div className="text-[13px] text-navy/70">Produits référencés</div>
              </div>
              <div className="card-pop p-6 bg-[#E8F5DE]">
                <div className="text-4xl font-display font-bold text-navy mb-2">120</div>
                <div className="text-[13px] text-navy/70">Producteurs locaux</div>
              </div>
              <div className="card-pop p-6 bg-[#E8F1FF]">
                <div className="text-4xl font-display font-bold text-navy mb-2">12 400</div>
                <div className="text-[13px] text-navy/70">Clients fidèles</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-20 bg-cream/30">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-navy text-4xl mb-4">Nos valeurs</h2>
            <p className="text-navy/70 max-w-2xl mx-auto">
              Ce qui guide nos actions au quotidien
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valeurs.map((valeur, i) => (
              <div key={i} className="card-soft p-6 bg-white text-center">
                <div className="text-5xl mb-4">{valeur.icon}</div>
                <h3 className="font-display font-bold text-navy text-xl mb-2">{valeur.title}</h3>
                <p className="text-[14px] text-navy/70 leading-relaxed">{valeur.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L'équipe */}
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-navy text-4xl mb-4">
              L'équipe <span className="font-script font-normal">MAM</span>
            </h2>
            <p className="text-navy/70">Des passionnés au service de votre quotidien</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {equipe.map((membre, i) => (
              <div key={i} className="card-soft p-6 text-center group hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">{membre.emoji}</div>
                <h3 className="font-display font-bold text-navy text-lg mb-1">{membre.nom}</h3>
                <p className="text-[13px] text-navy/60">{membre.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement local */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display font-bold text-4xl mb-6">
                Notre engagement <span className="text-yellow">local</span>
              </h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  <strong className="text-white">Chez MAM, le local n'est pas un argument marketing, c'est notre ADN.</strong>
                  Chaque semaine, nous travaillons avec plus de 120 producteurs mahorais pour vous proposer le meilleur
                  de notre île.
                </p>
                <p>
                  Des tomates de Kawéni aux mangues de Combani, du poisson de Mamoudzou au miel de M'Tsapéré : nous
                  mettons un point d'honneur à valoriser le savoir-faire local et à rémunérer justement nos partenaires.
                </p>
                <p>
                  <strong className="text-white">Résultat ?</strong> Des produits ultra-frais, une empreinte carbone
                  réduite, et le soutien direct à l'économie mahoraise.
                </p>
              </div>

              <div className="flex gap-4 mt-8">
                <Link to="/rayon/frais" className="btn-yellow px-6 py-3 text-[13px] font-bold inline-flex items-center gap-2">
                  Voir nos produits locaux
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-navy-deep border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-yellow flex items-center justify-center">
                    <Icon name="check" size={18} className="text-navy" strokeWidth={3} />
                  </div>
                  <div className="font-display font-bold text-lg">Circuits courts</div>
                </div>
                <p className="text-sm text-white/70">
                  Distance moyenne de 15km entre nos producteurs et nos entrepôts
                </p>
              </div>

              <div className="bg-navy-deep border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-yellow flex items-center justify-center">
                    <Icon name="check" size={18} className="text-navy" strokeWidth={3} />
                  </div>
                  <div className="font-display font-bold text-lg">Rémunération juste</div>
                </div>
                <p className="text-sm text-white/70">
                  Prix d'achat garantis et paiement sous 15 jours pour nos producteurs
                </p>
              </div>

              <div className="bg-navy-deep border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-yellow flex items-center justify-center">
                    <Icon name="check" size={18} className="text-navy" strokeWidth={3} />
                  </div>
                  <div className="font-display font-bold text-lg">Zéro gaspillage</div>
                </div>
                <p className="text-sm text-white/70">
                  Invendus redistribués aux associations locales chaque jour
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-yellow p-12 text-center">
            <h2 className="font-display font-bold text-navy text-4xl mb-4">Rejoignez l'aventure MAM</h2>
            <p className="text-navy/70 mb-8 max-w-2xl mx-auto">
              Plus de 12 000 Mahorais nous font confiance. Et vous ?
            </p>
            <Link to="/" className="btn-navy px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2">
              Commencer mes courses
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
