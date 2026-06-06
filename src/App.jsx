import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Icon from './components/Icon';
import ProductGlyph from './components/ProductGlyph';
import FloatingCart from './components/FloatingCart';
import HomePage from './pages/HomePage';
import ChintelLanding from './pages/ChintelLandingPage';
import PromosPage from './pages/PromosPage';
import RecettesPage from './pages/RecettesPage';
import ProPage from './pages/ProPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/WishlistPage';
import CataloguePage from './pages/CataloguePage';
// Pages rayons
import FraisPage from './pages/rayons/FraisPage';
import BoucheriePage from './pages/rayons/BoucheriePage';
import CremeriePage from './pages/rayons/CremeriePage';
import EpiceriePage from './pages/rayons/EpiceriePage';
import BoulangeriePage from './pages/rayons/BoulangeriePage';
import BoissonsPage from './pages/rayons/BoissonsPage';
import SurgelePage from './pages/rayons/SurgelePage';
import BioPage from './pages/rayons/BioPage';
import { NAV_LINKS } from './data';

// Logo Component
function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <svg width="36" height="36" viewBox="0 0 40 40" className="transition-transform group-hover:rotate-12 shrink-0">
        <circle cx="20" cy="20" r="18" fill="#FFD93D" />
        <text x="20" y="26" textAnchor="middle" fill="#0F1B3D" fontSize="14" fontWeight="700" fontFamily="Space Grotesk">
          M
        </text>
      </svg>
      <span className={`font-display font-bold text-[22px] tracking-tight transition-colors ${light ? 'text-white group-hover:text-yellow' : 'text-navy group-hover:text-yellow'}`}>
        MAM<span className="text-yellow">.</span>
      </span>
    </Link>
  );
}

// Utility Bar
const UTILITY_ITEMS = [
  { icon: 'truck', text: 'Livraison gratuite dès 60€' },
  { icon: 'clock', text: 'En 2h chrono à Mayotte' },
  { icon: 'shield', text: 'Satisfait ou remboursé' },
  { icon: 'star', text: 'Note 4.8/5 · +2 000 avis' },
  { icon: 'truck', text: 'Livraison gratuite dès 60€' },
  { icon: 'clock', text: 'En 2h chrono à Mayotte' },
  { icon: 'shield', text: 'Satisfait ou remboursé' },
  { icon: 'star', text: 'Note 4.8/5 · +2 000 avis' },
];

function UtilityBar() {
  return (
    <div className="bg-navy-deep text-white text-[12px] py-2 overflow-hidden">
      <div className="flex">
        <div className="marquee-track flex items-center gap-0 shrink-0">
          {UTILITY_ITEMS.map((item, i) => (
            <span key={i} className="flex items-center gap-8 px-8">
              <span className="flex items-center gap-2 whitespace-nowrap">
                <Icon name={item.icon} size={13} className="text-yellow shrink-0" />
                <span className="text-white/80">{item.text}</span>
              </span>
              <span className="text-white/20">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Navigation
function Nav({ cartCount, onCartOpen }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const updateWishlistCount = () => {
      const wishlist = JSON.parse(localStorage.getItem('mam-wishlist') || '[]');
      setWishlistCount(wishlist.length);
    };

    updateWishlistCount();
    window.addEventListener('wishlist-updated', updateWishlistCount);

    return () => {
      window.removeEventListener('wishlist-updated', updateWishlistCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-paper/85 nav-blur border-b border-line">
      <div className="max-w-[1320px] mx-auto px-6 py-4 flex items-center gap-6">
        <Logo />

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-2xl">
          <div
            className="flex items-center w-full bg-white border-1.5 border-navy rounded-full overflow-hidden transition-all hover:shadow-lg"
            style={{ borderWidth: 1.5, borderColor: 'var(--navy)' }}
          >
            <div className="pl-5 pr-3 text-navy">
              <Icon name="search" size={18} />
            </div>
            <input
              className="flex-1 py-2.5 outline-none text-[14px] bg-transparent text-navy placeholder:text-muted focus:placeholder:opacity-50 transition-all"
              placeholder="Tomates, baguette, lait…"
            />
            <button className="btn-yellow px-5 py-2 text-[13px] font-semibold mr-1 my-1 ripple">Chercher</button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-1 sm:gap-3 ml-auto">
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white text-navy text-[13px] font-medium transition-all hover-scale">
            <Icon name="user" size={18} /> <span className="hidden lg:inline">Mon compte</span>
          </button>
          <Link to="/liste-de-souhaits" className="hidden sm:flex relative p-2 rounded-full hover:bg-white text-navy transition-all heartbeat-hover">
            <Icon name="heart" size={18} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white min-w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center px-1 animate-slide-in-up">
                {wishlistCount}
              </span>
            )}
          </Link>
          <button onClick={onCartOpen} className="relative flex items-center gap-2 btn-navy px-4 sm:px-5 py-2.5 text-[13px] font-semibold ripple">
            <Icon name="cart" size={18} />
            <span className="hidden sm:inline">Panier</span>
            {cartCount > 0 && (
              <span className="bg-yellow text-navy min-w-[22px] h-[22px] rounded-full text-[11px] font-bold flex items-center justify-center px-1.5 tnum -mr-1 animate-slide-in-up glow-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sub-nav - Only show on home */}
      {isHome && (
        <div className="hidden md:flex max-w-[1320px] mx-auto px-6 pb-3 items-center gap-6 text-[13px] animate-slide-in-up">
          <Link to="/catalogue" className="flex items-center gap-2 text-navy font-medium hover:text-yellow transition-colors hover-scale">
            <Icon name="menu" size={16} /> Tous les rayons
          </Link>
          <span className="text-navy/20">|</span>
          <Link to="/promos" className="text-navy/70 hover:text-navy font-medium transition-colors hover-scale">Promos</Link>
          <Link to="/recettes" className="text-navy/70 hover:text-navy font-medium transition-colors hover-scale">Recettes</Link>
          <Link to="/pro" className="text-navy/70 hover:text-navy font-medium transition-colors hover-scale">Pro</Link>
          <div className="ml-auto flex items-center gap-2 text-navy/70">
            <Icon name="pin" size={14} />
            <span className="text-[12px]">
              Livré à <span className="font-semibold text-navy">Mayotte</span>
            </span>
          </div>
        </div>
      )}
    </header>
  );
}

// Cart Drawer
function CartDrawer({ open, onClose, cart, onInc, onDec, onRm }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 60 ? 0 : 4.9;
  const total = subtotal + shipping;
  const remaining = Math.max(0, 60 - subtotal);
  const progress = Math.min(100, (subtotal / 60) * 100);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[440px] bg-paper flex flex-col"
        style={{
          boxShadow: '-20px 0 40px rgba(15,27,61,0.15)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        <div className="px-6 py-5 border-b border-line flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-navy/55 font-semibold">Mon panier</div>
            <div className="font-display font-bold text-navy text-2xl">
              {cart.length} {cart.length > 1 ? 'articles' : 'article'}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="px-6 py-4 bg-yellow/30 border-b border-line">
            {remaining > 0 ? (
              <div className="text-[13px] text-navy">
                Plus que <span className="font-bold tnum">{remaining.toFixed(2).replace('.', ',')}€</span> pour la livraison{' '}
                <span className="font-bold">offerte</span> ! 🎉
              </div>
            ) : (
              <div className="text-[13px] text-navy font-semibold flex items-center gap-2">
                <Icon name="check" size={16} strokeWidth={3} /> Livraison offerte débloquée !
              </div>
            )}
            <div className="mt-2 h-2 bg-white rounded-full overflow-hidden">
              <div className="h-full bg-navy transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto rounded-full bg-yellow flex items-center justify-center mb-5">
                <Icon name="cart" size={28} className="text-navy" />
              </div>
              <div className="font-display font-bold text-navy text-xl">Ton panier est vide</div>
              <p className="text-[13px] text-navy/60 mt-2 mb-6">Laisse-toi tenter par nos produits frais.</p>
              <button onClick={onClose} className="btn-yellow px-6 py-3 text-[13px] font-bold">
                Voir le catalogue
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item, index) => (
                <li key={item.id} className="flex gap-3 bg-white rounded-2xl border border-line p-3 stagger-item hover-scale" style={{animationDelay: `${index * 50}ms`}}>
                  <div className="w-20 h-20 shrink-0 rounded-xl flex items-center justify-center" style={{ background: item.palette.bg }}>
                    <div className="w-14 h-14">
                      <ProductGlyph glyph={item.glyph} accent={item.palette.accent} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] text-navy/55 uppercase tracking-wider">{item.brand}</div>
                        <h4 className="font-display font-semibold text-navy text-[14px] leading-tight truncate">{item.name}</h4>
                        <div className="text-[11px] text-navy/55 mt-0.5">{item.weight}</div>
                      </div>
                      <button onClick={() => onRm(item.id)} className="text-navy/40 hover:text-navy">
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center bg-paper border border-line rounded-full">
                        <button onClick={() => onDec(item.id)} className="w-7 h-7 flex items-center justify-center text-navy hover:text-yellow">
                          <Icon name="minus" size={12} />
                        </button>
                        <span className="w-6 text-center text-[13px] font-semibold tnum">{item.quantity}</span>
                        <button onClick={() => onInc(item.id)} className="w-7 h-7 flex items-center justify-center text-navy hover:text-yellow">
                          <Icon name="plus" size={12} />
                        </button>
                      </div>
                      <div className="font-display font-bold text-navy text-[15px] tnum">
                        {(item.price * item.quantity).toFixed(2).replace('.', ',')}€
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-line p-6 space-y-3 bg-white">
            <div className="flex justify-between text-[13px] text-navy/70">
              <span>Sous-total</span>
              <span className="text-navy tnum">{subtotal.toFixed(2).replace('.', ',')}€</span>
            </div>
            <div className="flex justify-between text-[13px] text-navy/70">
              <span>Livraison</span>
              <span className="text-navy tnum">{shipping === 0 ? 'Offerte' : `${shipping.toFixed(2).replace('.', ',')}€`}</span>
            </div>
            <div className="flex justify-between items-end pt-2 border-t border-line">
              <span className="text-[12px] uppercase tracking-wider text-navy/55 font-semibold">Total</span>
              <span className="font-display font-bold text-navy text-2xl tnum">{total.toFixed(2).replace('.', ',')}€</span>
            </div>
            <Link
              to="/commander"
              onClick={onClose}
              className="btn-yellow w-full py-4 text-[14px] font-bold flex items-center justify-center gap-2 ripple btn-interactive"
            >
              Commander <Icon name="arrow-right" size={16} />
            </Link>
            <p className="text-[11px] text-navy/50 text-center">Paiement sécurisé · CB · Apple Pay · 3D Secure</p>
          </div>
        )}
      </aside>
    </>
  );
}

// Footer
function Footer() {
  const footerLinks = [
    {
      title: 'MAM',
      links: [
        { label: 'À propos', to: '/a-propos' },
        { label: 'Nos producteurs', to: '/a-propos' },
        { label: 'Recrutement', to: '/contact' },
        { label: 'Presse', to: '/contact' }
      ]
    },
    {
      title: 'Service',
      links: [
        { label: 'Aide & FAQ', to: '/contact' },
        { label: 'Livraison', to: '/contact' },
        { label: 'Suivi de commande', to: '/contact' },
        { label: 'Nous contacter', to: '/contact' }
      ]
    },
    {
      title: 'Pro',
      links: [
        { label: 'MAM Pro', to: '/pro' },
        { label: 'Restaurants', to: '/pro' },
        { label: 'Comités d\'entreprise', to: '/pro' },
        { label: 'Devenir partenaire', to: '/contact' }
      ]
    }
  ];

  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <Logo light />
            <p className="mt-4 text-white/65 text-[14px] leading-relaxed max-w-sm">
              Maison d'Alimentation Moderne. Le supermarché en ligne pensé pour celles et ceux qui aiment manger bien, vite et juste.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {['instagram', 'tiktok', 'facebook'].map((name, index) => (
                <a
                  key={name}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/8 hover:bg-yellow hover:text-navy transition-all flex items-center justify-center stagger-item bounce-hover"
                  style={{animationDelay: `${index * 100}ms`}}
                >
                  <Icon name={name} size={16} />
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((col) => (
            <div key={col.title}>
              <div className="font-display font-bold text-yellow text-[12px] uppercase tracking-[0.2em] mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-white/70 hover:text-yellow text-[13px] transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/55">
          <div>© 2026 MAM SAS — Tous droits réservés</div>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-white">Mentions légales</Link>
            <span>·</span>
            <Link to="/contact" className="hover:text-white">CGV</Link>
            <span>·</span>
            <span>🇫🇷 Mayotte</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    // Show toast notification
    setToast(`${product.name} ajouté au panier ! 🎉`);
    setTimeout(() => setToast(null), 2000);

    setCartOpen(true);
  };

  const incrementQuantity = (id) => {
    setCart((p) => p.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  };

  const decrementQuantity = (id) => {
    setCart((p) => p.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i)));
  };

  const removeFromCart = (id) => {
    setCart((p) => p.filter((i) => i.id !== id));
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] animate-slide-in-up">
          <div className="bg-navy text-white px-6 py-3 rounded-full shadow-lg border-2 border-yellow flex items-center gap-2 font-semibold">
            <Icon name="check" size={18} className="text-yellow" strokeWidth={3} />
            {toast}
          </div>
        </div>
      )}

      <UtilityBar />
      <Nav cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onAdd={addToCart} />} />
          <Route path="/chintel" element={<ChintelLanding />} />
          <Route path="/catalogue" element={<CataloguePage onAdd={addToCart} />} />
          <Route path="/rayon/frais" element={<FraisPage onAdd={addToCart} />} />
          <Route path="/rayon/boucherie" element={<BoucheriePage onAdd={addToCart} />} />
          <Route path="/rayon/cremerie" element={<CremeriePage onAdd={addToCart} />} />
          <Route path="/rayon/epicerie" element={<EpiceriePage onAdd={addToCart} />} />
          <Route path="/rayon/boulangerie" element={<BoulangeriePage onAdd={addToCart} />} />
          <Route path="/rayon/boissons" element={<BoissonsPage onAdd={addToCart} />} />
          <Route path="/rayon/surgele" element={<SurgelePage onAdd={addToCart} />} />
          <Route path="/rayon/bio" element={<BioPage onAdd={addToCart} />} />
          <Route path="/promos" element={<PromosPage onAdd={addToCart} />} />
          <Route path="/recettes" element={<RecettesPage />} />
          <Route path="/pro" element={<ProPage />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/liste-de-souhaits" element={<WishlistPage onAdd={addToCart} />} />
          <Route
            path="/commander"
            element={<CheckoutPage cart={cart} onInc={incrementQuantity} onDec={decrementQuantity} onRm={removeFromCart} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onInc={incrementQuantity}
        onDec={decrementQuantity}
        onRm={removeFromCart}
      />
      <FloatingCart cart={cart} onOpen={() => setCartOpen(true)} />
    </div>
  );
}

export default App;
