import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

function ProPage() {
  const avantages = [
    {
      icon: 'truck',
      title: 'Livraisons adaptées',
      description: 'Horaires flexibles et créneaux dédiés pour vos locaux professionnels'
    },
    {
      icon: 'tag',
      title: 'Tarifs préférentiels',
      description: 'Remises progressives selon vos volumes de commande'
    },
    {
      icon: 'clock',
      title: 'Commande simplifiée',
      description: 'Interface dédiée avec historique et favoris pour commander en 2 minutes'
    },
    {
      icon: 'user',
      title: 'Accompagnement personnalisé',
      description: 'Un conseiller dédié pour vous accompagner dans vos besoins'
    }
  ];

  const offres = [
    {
      title: 'Restaurant & Café',
      icon: '🍽️',
      features: [
        'Livraison 7j/7 dès 6h',
        'Produits frais sélectionnés',
        'Tarifs négociés',
        'Facture mensuelle'
      ],
      color: '#FFE5E5'
    },
    {
      title: 'Comité d\'Entreprise',
      icon: '🏢',
      features: [
        'Paniers personnalisés',
        'Livraison sur site',
        'Remise volume',
        'Gestion multi-utilisateurs'
      ],
      color: '#E8F1FF'
    },
    {
      title: 'Hôtel & Résidence',
      icon: '🏨',
      features: [
        'Gamme étendue',
        'Livraison planifiée',
        'Service prioritaire',
        'Conditions spéciales'
      ],
      color: '#FFF3D6'
    }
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
            <span className="text-navy font-medium">MAM Pro</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy text-white py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-yellow text-navy rounded-full px-4 py-2 text-[13px] font-bold mb-6">
              <Icon name="sparkles" size={16} />
              Solution professionnelle
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl tracking-tight mb-6">
              MAM <span className="text-yellow">Pro</span>
            </h1>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              La solution de courses en ligne pensée pour les professionnels de Mayotte.
              Restaurants, hôtels, entreprises : approvisionnez-vous simplement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-yellow px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2 justify-center">
                Demander un devis
                <Icon name="arrow-right" size={16} />
              </button>
              <button className="btn-outline px-7 py-4 text-[14px] font-semibold inline-flex items-center gap-2 justify-center text-white border-white hover:bg-white hover:text-navy">
                Nous contacter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-navy text-4xl mb-4">
              Pourquoi choisir <span className="font-script font-normal">MAM Pro</span> ?
            </h2>
            <p className="text-navy/70 max-w-2xl mx-auto">
              Des services adaptés aux besoins des professionnels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {avantages.map((avantage, i) => (
              <div key={i} className="card-soft p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-yellow flex items-center justify-center mx-auto mb-4">
                  <Icon name={avantage.icon} size={28} className="text-navy" strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-navy text-lg mb-2">{avantage.title}</h3>
                <p className="text-[14px] text-navy/70 leading-relaxed">{avantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offres */}
      <section className="py-20 bg-cream/30">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-navy text-4xl mb-4">Nos offres professionnelles</h2>
            <p className="text-navy/70">Choisissez la formule adaptée à votre activité</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offres.map((offre, i) => (
              <div key={i} className="card-pop overflow-hidden bg-white">
                <div className="h-32 flex items-center justify-center text-6xl" style={{ background: offre.color }}>
                  {offre.icon}
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-navy text-2xl mb-4">{offre.title}</h3>
                  <ul className="space-y-3 mb-6">
                    {offre.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-[14px] text-navy/80">
                        <Icon name="check" size={16} className="text-yellow shrink-0 mt-0.5" strokeWidth={3} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="btn-navy w-full py-3 text-[13px] font-semibold">Demander un devis</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '200+', label: 'Professionnels clients' },
              { value: '95%', label: 'Satisfaction client' },
              { value: '24h', label: 'Délai de livraison max' },
              { value: '2 000+', label: 'Références produits' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-display font-bold text-4xl md:text-5xl text-navy tnum mb-2">{stat.value}</div>
                <div className="text-[13px] text-navy/60 uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-[1320px] mx-auto px-6">
          <h2 className="font-display font-bold text-4xl text-center mb-12">
            Ils nous font <span className="text-yellow">confiance</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-navy-deep border border-white/10 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow flex items-center justify-center font-display font-bold text-navy text-xl">
                  R
                </div>
                <div>
                  <div className="font-semibold">Restaurant Le Baobab</div>
                  <div className="text-sm text-white/60">Mamoudzou</div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed">
                "MAM Pro nous fait gagner un temps précieux. Les livraisons sont ponctuelles et les produits toujours frais.
                Notre conseiller comprend nos besoins et nous propose régulièrement de nouvelles références."
              </p>
            </div>

            <div className="bg-navy-deep border border-white/10 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow flex items-center justify-center font-display font-bold text-navy text-xl">
                  H
                </div>
                <div>
                  <div className="font-semibold">Hôtel Jardin d'Ylang</div>
                  <div className="text-sm text-white/60">Petite-Terre</div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed">
                "La qualité des produits est au rendez-vous. Nous apprécions particulièrement la sélection locale
                et bio qui correspond aux attentes de notre clientèle. Service impeccable."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Contact */}
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-yellow p-12 text-center">
            <h2 className="font-display font-bold text-navy text-4xl mb-4">Prêt à simplifier vos courses ?</h2>
            <p className="text-navy/70 mb-8 max-w-2xl mx-auto">
              Contactez-nous pour découvrir comment MAM Pro peut vous accompagner
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-navy px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2 justify-center">
                <Icon name="user" size={16} />
                Demander un devis
              </button>
              <button className="btn-outline px-7 py-4 text-[14px] font-semibold inline-flex items-center gap-2 justify-center">
                <Icon name="sparkles" size={16} />
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProPage;
