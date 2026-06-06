import { Link } from 'react-router-dom';
import Categories from '../components/Categories';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import ProductGlyph from '../components/ProductGlyph';
import { PRODUCTS, STATS, PROMOS } from '../data';

function Hero() {
  const scrollToPromos = (e) => {
    e.preventDefault();
    document.getElementById('promos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToCatalogue = (e) => {
    e.preventDefault();
    document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative bg-navy overflow-hidden" style={{ minHeight: '88vh', display: 'flex', alignItems: 'center' }}>
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 dot-grid-light" />
        <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-yellow/8 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-yellow/5 blur-3xl" />
      </div>

      <div className="max-w-[1320px] mx-auto px-6 py-24 md:py-32 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — content */}
          <div>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2.5 bg-yellow/10 border border-yellow/25 rounded-full px-4 py-2 mb-8 group hover:bg-yellow/18 transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-yellow pulse-dot shrink-0" />
              <span className="text-yellow text-[13px] font-semibold">Fraîchement récolté · Livraison 2h</span>
              <Icon name="arrow-right" size={13} className="text-yellow/70 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <h1
              className="font-display font-bold text-white leading-[1.05] tracking-tight mb-6"
              style={{ fontSize: 'clamp(38px, 5.5vw, 72px)' }}
            >
              Courses fraîches,
              <br />
              <span className="text-gradient-yellow">livrées vite</span>
            </h1>

            <p className="text-white/60 text-[17px] leading-relaxed mb-10 max-w-[460px]">
              Plus de <span className="font-semibold text-white">2 000 produits</span> sélectionnés de nos{' '}
              <span className="font-semibold text-white">120 producteurs</span> locaux.
              Livraison le jour même à Mayotte.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={scrollToCatalogue}
                className="btn-yellow px-8 py-4 font-bold text-[15px] flex items-center gap-3 ripple glow-yellow"
              >
                Découvrir les produits
                <Icon name="arrow-right" size={18} />
              </button>
              <button
                onClick={scrollToPromos}
                className="btn-outline-white px-7 py-4 font-semibold text-[15px] flex items-center gap-2"
              >
                <Icon name="tag" size={16} />
                Voir les promos
              </button>
            </div>

            <p className="text-white/30 text-[13px]">
              ✓ Sans engagement &nbsp;·&nbsp; Livraison offerte dès 60€ &nbsp;·&nbsp; Satisfait ou remboursé
            </p>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-1 mt-12 pt-10 border-t border-white/10">
              {STATS.map((stat, i) => (
                <div key={i} className={i > 0 ? 'border-l border-white/10 pl-4 md:pl-6' : ''}>
                  <div className="font-display font-bold text-yellow tnum" style={{ fontSize: 'clamp(20px, 2.5vw, 30px)' }}>{stat.value}</div>
                  <div className="overline text-white/40 mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-[480px] h-[480px]">
              {/* Concentric rings */}
              <div className="absolute inset-0 rounded-full border border-yellow/12" />
              <div className="absolute inset-10 rounded-full border border-yellow/10" />
              {/* Center */}
              <div className="absolute inset-20 rounded-full bg-gradient-to-br from-yellow/15 to-yellow/5 border border-yellow/15 flex flex-col items-center justify-center">
                <div className="font-display font-extrabold text-yellow tracking-tighter" style={{ fontSize: 54, lineHeight: 1 }}>MAM</div>
                <div className="text-white/40 text-[10px] tracking-[0.3em] uppercase mt-1.5">Mayotte</div>
              </div>

              {/* Floating product cards */}
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-3 flex items-center gap-3 animate-float"
                style={{ animationDelay: '0s', boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#FFE5E5' }}>
                  <ProductGlyph glyph="tomato" accent="#E94B5C" />
                </div>
                <div>
                  <div className="text-[10px] text-navy/45 font-medium uppercase tracking-wider">Frais du jour</div>
                  <div className="text-navy font-bold text-[15px] tnum">4,20€</div>
                </div>
              </div>

              <div
                className="absolute right-2 top-1/3 bg-white rounded-2xl px-4 py-3 flex items-center gap-3 animate-float"
                style={{ animationDelay: '1s', boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#FFF3D6' }}>
                  <ProductGlyph glyph="baguette" accent="#D4934D" />
                </div>
                <div>
                  <div className="text-[10px] text-navy/45 font-medium uppercase tracking-wider">Boulangerie</div>
                  <div className="text-navy font-bold text-[15px] tnum">1,40€</div>
                </div>
              </div>

              <div
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-2xl px-4 py-3 flex items-center gap-3 animate-float"
                style={{ animationDelay: '1.5s', boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#E8F5DE' }}>
                  <ProductGlyph glyph="avocado" accent="#5DA158" />
                </div>
                <div>
                  <div className="text-[10px] text-navy/45 font-medium uppercase tracking-wider">Bio & Local</div>
                  <div className="text-navy font-bold text-[15px] tnum">3,50€</div>
                </div>
              </div>

              {/* Delivery badge */}
              <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-yellow rounded-2xl px-5 py-3 flex items-center gap-2.5 animate-float"
                style={{ animationDelay: '0.5s', boxShadow: '0 8px 24px rgba(255,217,61,0.4)' }}
              >
                <Icon name="truck" size={18} className="text-navy shrink-0" />
                <div>
                  <div className="text-navy/55 text-[10px] font-medium uppercase tracking-wider">Livraison</div>
                  <div className="text-navy font-bold text-[14px]">En 2h chrono</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PromosSection() {
  return (
    <section id="promos" className="py-20 md:py-24 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none dot-grid-light" />
      <div className="absolute -top-60 -right-60 w-[600px] h-[600px] rounded-full bg-yellow/6 blur-3xl pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow/10 border border-yellow/20 rounded-full px-4 py-2 mb-5">
              <Icon name="sparkles" size={14} className="text-yellow" />
              <span className="text-yellow overline">Offres de la semaine</span>
            </div>
            <h2 className="font-display font-bold text-white tracking-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
              Promotions
            </h2>
          </div>
          <Link
            to="/promos"
            className="btn-outline-white px-6 py-3 font-semibold text-[14px] flex items-center gap-2 self-start md:self-auto"
          >
            Toutes les promos <Icon name="arrow-right" size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PROMOS.map((promo, i) => (
            <div
              key={i}
              className="card-pop bg-white rounded-3xl p-8 stagger-item flex flex-col"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className="inline-flex items-center self-start px-3 py-1.5 rounded-full text-white text-[11px] font-bold uppercase tracking-wider mb-6"
                style={{ background: promo.color }}
              >
                {promo.tag}
              </div>

              <h3 className="font-display font-bold text-navy text-2xl mb-2 leading-tight">{promo.title}</h3>
              <p className="text-navy/55 text-[14px] mb-6 leading-relaxed flex-1">{promo.subtitle}</p>

              <div className="space-y-4">
                {promo.price && (
                  <div className="flex items-end gap-3">
                    <div className="font-display font-bold text-4xl text-navy tnum">
                      {promo.price.toFixed(2).replace('.', ',')}€
                    </div>
                    {promo.oldPrice && (
                      <div className="text-xl text-navy/30 line-through tnum mb-1">
                        {promo.oldPrice.toFixed(2).replace('.', ',')}€
                      </div>
                    )}
                  </div>
                )}
                {promo.discount && (
                  <div className="font-display font-bold text-yellow" style={{ fontSize: 52 }}>{promo.discount}</div>
                )}
                {promo.code && (
                  <div className="bg-paper border-2 border-dashed border-navy/15 px-4 py-3 rounded-xl inline-block">
                    <div className="overline text-navy/40 mb-0.5">Code promo</div>
                    <div className="font-mono font-bold text-navy text-lg tracking-wider">{promo.code}</div>
                  </div>
                )}

                <Link
                  to="/catalogue"
                  className="btn-yellow w-full py-3.5 text-[14px] font-bold inline-flex items-center justify-center gap-2"
                >
                  {promo.code ? 'Utiliser le code' : 'Découvrir'}
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGrid({ onAdd }) {
  return (
    <section id="best-sellers" className="py-20 md:py-24 bg-paper">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-0.5 bg-yellow inline-block" />
              <span className="overline text-yellow">Nos best-sellers</span>
            </div>
            <h2 className="font-display font-bold text-navy tracking-tight" style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
              Sélection<br className="hidden md:block" /> de la semaine
            </h2>
          </div>
          <Link
            to="/catalogue"
            className="flex items-center gap-2 text-navy/50 hover:text-navy text-[14px] font-semibold transition-colors group self-start md:self-auto"
          >
            Voir tous les produits
            <Icon name="arrow-right" size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 mb-12">
          {PRODUCTS.slice(0, 8).map((p, index) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/catalogue"
            className="btn-navy inline-flex items-center gap-3 px-10 py-4 font-bold text-[15px]"
          >
            Voir le catalogue complet
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onAdd }) {
  return (
    <>
      <Hero />
      <Categories />
      <PromosSection />
      <ProductGrid onAdd={onAdd} />
    </>
  );
}

export default HomePage;
