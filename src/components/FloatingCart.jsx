import { useState, useEffect } from 'react';
import Icon from './Icon';
import ProductGlyph from './ProductGlyph';

function FloatingCart({ cart, onOpen }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating cart after scrolling 200px
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-expand when items are added
  useEffect(() => {
    if (totalItems > 0) {
      setIsExpanded(true);
      // Auto-collapse after 3 seconds
      const timer = setTimeout(() => setIsExpanded(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [totalItems]);

  if (!isVisible || totalItems === 0) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
    >
      <button
        onClick={onOpen}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className={`group relative flex items-center gap-3 bg-navy text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden ${
          isExpanded ? 'pr-6 pl-5 py-4' : 'w-16 h-16 justify-center'
        }`}
        style={{
          boxShadow: '0 10px 40px rgba(15, 27, 61, 0.3), 0 0 0 4px rgba(255, 217, 61, 0.2)',
        }}
      >
        {/* Ripple effect on hover */}
        <div className="absolute inset-0 bg-yellow/10 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></div>

        {/* Cart Icon with Badge */}
        <div className="relative shrink-0">
          <Icon name="cart" size={24} className="relative z-10" />
          <span className="absolute -top-2 -right-2 bg-yellow text-navy min-w-[20px] h-[20px] rounded-full text-[11px] font-bold flex items-center justify-center px-1 tnum animate-slide-in-up">
            {totalItems}
          </span>
        </div>

        {/* Expanded Content */}
        <div
          className={`flex flex-col items-start transition-all duration-300 ${
            isExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'
          }`}
        >
          <div className="text-[11px] text-white/70 uppercase tracking-wider font-bold whitespace-nowrap">
            Mon panier
          </div>
          <div className="font-display font-bold text-xl text-yellow tnum whitespace-nowrap">
            {totalPrice.toFixed(2).replace('.', ',')}€
          </div>
        </div>

        {/* Arrow indicator when expanded */}
        {isExpanded && (
          <Icon
            name="arrow-right"
            size={16}
            className="shrink-0 ml-auto animate-slide-in-right"
          />
        )}

        {/* Pulse ring animation */}
        <div className="absolute inset-0 rounded-full border-2 border-yellow animate-ping opacity-20"></div>
      </button>

      {/* Quick actions tooltip */}
      {isExpanded && cart.length > 0 && (
        <div className="absolute bottom-full right-0 mb-3 animate-slide-in-up">
          <div className="bg-white rounded-2xl shadow-xl border border-line p-4 min-w-[280px]">
            <div className="text-[11px] text-navy/50 uppercase tracking-wider font-bold mb-3">
              Derniers ajouts
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
              {cart.slice(-3).reverse().map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-paper transition-colors"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 p-1"
                    style={{ background: item.palette.bg }}
                  >
                    <ProductGlyph glyph={item.glyph} accent={item.palette.accent} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold text-navy truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-navy/60 tnum">
                      {item.quantity}x • {(item.price * item.quantity).toFixed(2).replace('.', ',')}€
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 3 && (
              <div className="text-[11px] text-navy/50 mt-2 text-center">
                +{cart.length - 3} autre{cart.length - 3 > 1 ? 's' : ''} article{cart.length - 3 > 1 ? 's' : ''}
              </div>
            )}

            <div className="mt-3 pt-3 border-t border-line flex items-center justify-between">
              <div className="text-[12px] text-navy/60">Total</div>
              <div className="font-display font-bold text-navy text-lg tnum">
                {totalPrice.toFixed(2).replace('.', ',')}€
              </div>
            </div>
          </div>

          {/* Arrow pointing down */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-line transform rotate-45"></div>
        </div>
      )}
    </div>
  );
}

export default FloatingCart;
