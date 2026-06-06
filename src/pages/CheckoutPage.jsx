import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductGlyph from '../components/ProductGlyph';

function CheckoutPage({ cart, onInc, onDec, onRm }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    prenom: '',
    nom: '',
    telephone: '',
    adresse: '',
    ville: '',
    codePostal: '',
    instructions: '',
    creneau: 'aujourd-hui',
    paiement: 'carte'
  });

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 60 ? 0 : 4.9;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    // Vider le panier après 2 secondes et rediriger
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto rounded-full bg-yellow flex items-center justify-center mb-6">
            <Icon name="cart" size={40} className="text-navy" />
          </div>
          <h1 className="font-display font-bold text-navy text-3xl mb-4">Votre panier est vide</h1>
          <p className="text-navy/70 mb-8">Ajoutez des produits pour passer commande</p>
          <Link to="/" className="btn-yellow px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2">
            <Icon name="arrow-left" size={16} />
            Retour aux courses
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <div className="w-32 h-32 mx-auto rounded-full bg-[#7CC576] flex items-center justify-center mb-6">
            <Icon name="check" size={64} className="text-white" strokeWidth={3} />
          </div>
          <h1 className="font-display font-bold text-navy text-4xl mb-4">
            Commande confirmée ! 🎉
          </h1>
          <p className="text-navy/70 text-lg mb-8">
            Votre commande #{Math.floor(Math.random() * 100000)} a bien été enregistrée.
            <br />
            Vous recevrez un SMS de confirmation dans quelques instants.
          </p>
          <div className="card-soft p-6 bg-white mb-8 text-left max-w-md mx-auto">
            <h3 className="font-display font-bold text-navy mb-4">Récapitulatif</h3>
            <div className="space-y-2 text-[14px]">
              <div className="flex justify-between">
                <span className="text-navy/70">Montant</span>
                <span className="font-semibold text-navy">{total.toFixed(2).replace('.', ',')}€</span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy/70">Livraison</span>
                <span className="font-semibold text-navy">{formData.creneau === 'aujourd-hui' ? "Aujourd'hui" : 'Demain'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy/70">Adresse</span>
                <span className="font-semibold text-navy">{formData.ville}</span>
              </div>
            </div>
          </div>
          <p className="text-[13px] text-navy/60 mb-6">
            Redirection vers l'accueil dans quelques secondes...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-[13px]">
            <Link to="/" className="text-navy/60 hover:text-navy">Accueil</Link>
            <span className="text-navy/30">›</span>
            <span className="text-navy font-medium">Commander</span>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-cream/30 border-b border-line">
        <div className="max-w-[1320px] mx-auto px-6 py-6">
          <div className="flex items-center justify-center gap-4">
            {[
              { num: 1, label: 'Panier' },
              { num: 2, label: 'Livraison' },
              { num: 3, label: 'Paiement' }
            ].map((s) => (
              <div key={s.num} className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[14px] ${
                      step >= s.num
                        ? 'bg-navy text-white'
                        : 'bg-white border border-line text-navy/40'
                    }`}
                  >
                    {s.num}
                  </div>
                  <span className={`text-[14px] font-semibold ${step >= s.num ? 'text-navy' : 'text-navy/40'}`}>
                    {s.label}
                  </span>
                </div>
                {s.num < 3 && <div className="w-12 h-0.5 bg-line" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Étape 1: Panier */}
              {step === 1 && (
                <div className="card-soft p-6 bg-white">
                  <h2 className="font-display font-bold text-navy text-2xl mb-6">Votre panier</h2>
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 pb-4 border-b border-line last:border-0">
                        <div className="w-20 h-20 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.palette.bg }}>
                          <div className="w-14 h-14">
                            <ProductGlyph glyph={item.glyph} accent={item.palette.accent} />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display font-semibold text-navy">{item.name}</h3>
                          <p className="text-[13px] text-navy/60">{item.brand} • {item.weight}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center bg-paper border border-line rounded-full">
                              <button type="button" onClick={() => onDec(item.id)} className="w-8 h-8 flex items-center justify-center">
                                <Icon name="minus" size={14} />
                              </button>
                              <span className="w-8 text-center font-semibold text-[14px]">{item.quantity}</span>
                              <button type="button" onClick={() => onInc(item.id)} className="w-8 h-8 flex items-center justify-center">
                                <Icon name="plus" size={14} />
                              </button>
                            </div>
                            <button type="button" onClick={() => onRm(item.id)} className="text-[13px] text-navy/60 hover:text-navy">
                              Retirer
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-display font-bold text-navy text-lg">
                            {(item.price * item.quantity).toFixed(2).replace('.', ',')}€
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-yellow w-full py-4 text-[14px] font-bold mt-6 flex items-center justify-center gap-2"
                  >
                    Continuer
                    <Icon name="arrow-right" size={16} />
                  </button>
                </div>
              )}

              {/* Étape 2: Livraison */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="card-soft p-6 bg-white">
                    <h2 className="font-display font-bold text-navy text-2xl mb-6">Informations de livraison</h2>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[13px] font-semibold text-navy mb-2">Prénom *</label>
                          <input
                            type="text"
                            name="prenom"
                            value={formData.prenom}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                          />
                        </div>
                        <div>
                          <label className="block text-[13px] font-semibold text-navy mb-2">Nom *</label>
                          <input
                            type="text"
                            name="nom"
                            value={formData.nom}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[13px] font-semibold text-navy mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                        />
                      </div>

                      <div>
                        <label className="block text-[13px] font-semibold text-navy mb-2">Téléphone *</label>
                        <input
                          type="tel"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                        />
                      </div>

                      <div>
                        <label className="block text-[13px] font-semibold text-navy mb-2">Adresse *</label>
                        <input
                          type="text"
                          name="adresse"
                          value={formData.adresse}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[13px] font-semibold text-navy mb-2">Ville *</label>
                          <select
                            name="ville"
                            value={formData.ville}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                          >
                            <option value="">Choisir...</option>
                            <option value="Mamoudzou">Mamoudzou</option>
                            <option value="Koungou">Koungou</option>
                            <option value="Dzaoudzi">Dzaoudzi</option>
                            <option value="Pamandzi">Pamandzi</option>
                            <option value="Sada">Sada</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[13px] font-semibold text-navy mb-2">Code postal *</label>
                          <input
                            type="text"
                            name="codePostal"
                            value={formData.codePostal}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-line rounded-xl outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[13px] font-semibold text-navy mb-2">Créneau de livraison *</label>
                        <div className="grid grid-cols-2 gap-3">
                          <label className={`card-soft p-4 cursor-pointer ${formData.creneau === 'aujourd-hui' ? 'border-2 border-navy' : ''}`}>
                            <input
                              type="radio"
                              name="creneau"
                              value="aujourd-hui"
                              checked={formData.creneau === 'aujourd-hui'}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div className="font-semibold text-navy">Aujourd'hui</div>
                            <div className="text-[13px] text-navy/60">Livraison en 2h</div>
                          </label>
                          <label className={`card-soft p-4 cursor-pointer ${formData.creneau === 'demain' ? 'border-2 border-navy' : ''}`}>
                            <input
                              type="radio"
                              name="creneau"
                              value="demain"
                              checked={formData.creneau === 'demain'}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div className="font-semibold text-navy">Demain</div>
                            <div className="text-[13px] text-navy/60">Créneau au choix</div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button type="button" onClick={() => setStep(1)} className="btn-outline px-6 py-4 text-[14px] font-semibold">
                      Retour
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="btn-yellow flex-1 py-4 text-[14px] font-bold flex items-center justify-center gap-2"
                    >
                      Continuer
                      <Icon name="arrow-right" size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Étape 3: Paiement */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="card-soft p-6 bg-white">
                    <h2 className="font-display font-bold text-navy text-2xl mb-6">Mode de paiement</h2>
                    <div className="space-y-3">
                      <label className={`card-soft p-4 cursor-pointer flex items-center gap-3 ${formData.paiement === 'carte' ? 'border-2 border-navy' : ''}`}>
                        <input
                          type="radio"
                          name="paiement"
                          value="carte"
                          checked={formData.paiement === 'carte'}
                          onChange={handleChange}
                          className="w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-navy">Carte bancaire</div>
                          <div className="text-[13px] text-navy/60">Paiement sécurisé 3D Secure</div>
                        </div>
                      </label>
                      <label className={`card-soft p-4 cursor-pointer flex items-center gap-3 ${formData.paiement === 'especes' ? 'border-2 border-navy' : ''}`}>
                        <input
                          type="radio"
                          name="paiement"
                          value="especes"
                          checked={formData.paiement === 'especes'}
                          onChange={handleChange}
                          className="w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-navy">Espèces à la livraison</div>
                          <div className="text-[13px] text-navy/60">Payez le livreur en liquide</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button type="button" onClick={() => setStep(2)} className="btn-outline px-6 py-4 text-[14px] font-semibold">
                      Retour
                    </button>
                    <button
                      type="submit"
                      className="btn-yellow flex-1 py-4 text-[14px] font-bold flex items-center justify-center gap-2"
                    >
                      Valider la commande
                      <Icon name="check" size={16} strokeWidth={3} />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Récapitulatif */}
          <div className="lg:col-span-1">
            <div className="card-soft p-6 bg-white sticky top-24">
              <h3 className="font-display font-bold text-navy text-xl mb-4">Récapitulatif</h3>
              <div className="space-y-3 pb-4 border-b border-line">
                <div className="flex justify-between text-[14px]">
                  <span className="text-navy/70">Sous-total</span>
                  <span className="font-semibold text-navy">{subtotal.toFixed(2).replace('.', ',')}€</span>
                </div>
                <div className="flex justify-between text-[14px]">
                  <span className="text-navy/70">Livraison</span>
                  <span className="font-semibold text-navy">
                    {shipping === 0 ? 'Offerte' : `${shipping.toFixed(2).replace('.', ',')}€`}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-end pt-4 mb-6">
                <span className="text-[13px] uppercase tracking-wider text-navy/55 font-semibold">Total</span>
                <span className="font-display font-bold text-navy text-3xl">{total.toFixed(2).replace('.', ',')}€</span>
              </div>

              {subtotal < 60 && (
                <div className="bg-yellow/20 rounded-xl p-4 mb-4">
                  <div className="text-[13px] text-navy">
                    Plus que <span className="font-bold">{(60 - subtotal).toFixed(2).replace('.', ',')}€</span> pour la livraison offerte !
                  </div>
                </div>
              )}

              <div className="space-y-2 text-[12px] text-navy/60">
                <div className="flex items-center gap-2">
                  <Icon name="check" size={14} className="text-[#7CC576]" strokeWidth={3} />
                  <span>Paiement 100% sécurisé</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="check" size={14} className="text-[#7CC576]" strokeWidth={3} />
                  <span>Satisfait ou remboursé 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="check" size={14} className="text-[#7CC576]" strokeWidth={3} />
                  <span>Service client 7j/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
