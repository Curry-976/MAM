import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data';
import Icon from './Icon';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function Categories() {
  return (
    <section className="py-20 md:py-24 bg-cream relative">
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-6 relative z-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-0.5 bg-yellow inline-block" />
              <span className="overline text-yellow">Nos rayons</span>
            </div>
            <h2
              className="font-display font-bold text-navy tracking-tight"
              style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}
            >
              Explorez nos<br className="hidden md:block" /> catégories
            </h2>
          </div>
          <Link
            to="/catalogue"
            className="flex items-center gap-2 text-navy/50 hover:text-navy text-[14px] font-semibold transition-colors group self-start md:self-auto"
          >
            Tous les rayons
            <Icon name="arrow-right" size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <Link
                to={`/rayon/${c.id}`}
                className="card-pop flex flex-col items-center text-center gap-3 p-5 group h-full"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl transition-transform duration-300 group-hover:scale-110"
                  style={{ background: c.color + '22' }}
                >
                  {c.emoji}
                </div>
                <div className="font-display font-bold text-navy text-[13px] leading-tight group-hover:text-yellow transition-colors">
                  {c.name}
                </div>
                <div className="overline text-navy/40 group-hover:text-navy/60 transition-colors">
                  {c.count}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
