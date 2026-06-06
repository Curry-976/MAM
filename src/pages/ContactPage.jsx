import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

function ContactPage() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: 'commande',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const moyens = [
    {
      icon: 'user',
      title: 'Chat en direct',
      description: 'Disponible 7j/7 de 8h à 20h',
      action: 'Démarrer le chat',
      color: '#FFD93D'
    },
    {
      icon: 'sparkles',
      title: 'Email',
      description: 'contact@mam-mayotte.com',
      action: 'Envoyer un email',
      color: '#5BA8E5'
    },
    {
      icon: 'clock',
      title: 'Téléphone',
      description: '+262 269 XX XX XX',
      action: 'Appeler',
      color: '#7CC576'
    }
  ];

  const faq = [
    {
      question: 'Quels sont vos horaires de livraison ?',
      reponse: 'Nous livrons 7j/7 de 8h à 20h. Commandez avant 18h pour une livraison le jour même.'
    },
    {
      question: 'Comment suivre ma commande ?',
      reponse: 'Vous recevez un SMS avec le suivi en temps réel dès que votre commande est prise en charge.'
    },
    {
      question: 'Que faire si un produit ne me convient pas ?',
      reponse: 'Satisfait ou remboursé sous 24h. Contactez-nous et nous gérons le retour immédiatement.'
    },
    {
      question: 'Livrez-vous partout à Mayotte ?',
      reponse: 'Oui ! Nous couvrons toute l\'île : Mamoudzou, Petite-Terre, Sada, Pamandzi, et tous les villages.'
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
            <span className="text-navy font-medium">Contact</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-yellow/20 to-paper py-16">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-navy text-5xl md:text-6xl tracking-tight mb-4">
            Une question ? <span className="font-script font-normal">On vous répond</span>
          </h1>
          <p className="text-lg text-navy/70 max-w-2xl mx-auto">
            Notre équipe est disponible 7j/7 pour vous accompagner
          </p>
        </div>
      </section>

      {/* Moyens de contact */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {moyens.map((moyen, i) => (
              <div key={i} className="card-soft p-6 text-center hover:scale-105 transition-transform">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: moyen.color + '22' }}
                >
                  <Icon name={moyen.icon} size={28} className="text-navy" strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-navy text-xl mb-2">{moyen.title}</h3>
                <p className="text-[14px] text-navy/70 mb-4">{moyen.description}</p>
                <button className="btn-outline px-5 py-2.5 text-[13px] font-semibold w-full">{moyen.action}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section className="py-16 bg-cream/30">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire */}
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-6">Envoyez-nous un message</h2>

              {submitted ? (
                <div className="card-soft p-8 bg-[#E8F5DE] border-[#7CC576]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#7CC576] flex items-center justify-center">
                      <Icon name="check" size={24} className="text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-navy text-xl">Message envoyé !</h3>
                      <p className="text-[14px] text-navy/70">Nous vous répondons sous 2h maximum</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card-soft p-6 bg-white space-y-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-navy mb-2">Nom complet *</label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy transition"
                      placeholder="Jean Dupont"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-navy mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy transition"
                      placeholder="jean@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-navy mb-2">Téléphone</label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy transition"
                      placeholder="+262 269 XX XX XX"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-navy mb-2">Sujet *</label>
                    <select
                      name="sujet"
                      value={formData.sujet}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy transition"
                    >
                      <option value="commande">Ma commande</option>
                      <option value="produit">Question sur un produit</option>
                      <option value="livraison">Livraison</option>
                      <option value="partenariat">Devenir partenaire</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-navy mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy transition resize-none"
                      placeholder="Décrivez votre demande..."
                    />
                  </div>

                  <button type="submit" className="btn-yellow w-full py-4 text-[14px] font-bold flex items-center justify-center gap-2">
                    Envoyer le message
                    <Icon name="arrow-right" size={16} />
                  </button>

                  <p className="text-[11px] text-navy/50 text-center">
                    Temps de réponse moyen : <strong>2 heures</strong> · 7j/7
                  </p>
                </form>
              )}
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-display font-bold text-navy text-3xl mb-6">Questions fréquentes</h2>

              <div className="space-y-4">
                {faq.map((item, i) => (
                  <div key={i} className="card-soft p-5 bg-white">
                    <h3 className="font-display font-semibold text-navy text-[16px] mb-2 flex items-start gap-2">
                      <Icon name="sparkles" size={16} className="text-yellow shrink-0 mt-1" />
                      {item.question}
                    </h3>
                    <p className="text-[14px] text-navy/70 leading-relaxed pl-6">{item.reponse}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link to="/faq" className="text-[14px] font-semibold text-navy hover:text-yellow flex items-center gap-2">
                  Voir toutes les questions
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="py-16">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="card-pop bg-navy text-white p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <Icon name="clock" size={32} className="text-yellow mx-auto mb-3" strokeWidth={2} />
                <h3 className="font-display font-bold text-lg mb-2">Horaires</h3>
                <p className="text-white/70 text-[14px]">
                  Service client<br />
                  7j/7 · 8h - 20h
                </p>
              </div>
              <div>
                <Icon name="pin" size={32} className="text-yellow mx-auto mb-3" strokeWidth={2} />
                <h3 className="font-display font-bold text-lg mb-2">Adresse</h3>
                <p className="text-white/70 text-[14px]">
                  Zone Industrielle<br />
                  Kawéni, Mamoudzou
                </p>
              </div>
              <div>
                <Icon name="truck" size={32} className="text-yellow mx-auto mb-3" strokeWidth={2} />
                <h3 className="font-display font-bold text-lg mb-2">Livraison</h3>
                <p className="text-white/70 text-[14px]">
                  Toute l'île de Mayotte<br />
                  En 2h chrono
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
