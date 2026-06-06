import { useState, useEffect, useMemo } from 'react';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data';

function CataloguePage({ onAdd }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popular'); // popular, price-asc, price-desc, name, rating
  const [showFilters, setShowFilters] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Generate more products for demo (repeat existing ones with variations)
  const allProducts = useMemo(() => {
    const extended = [...PRODUCTS];
    // Add variations for a fuller catalog
    PRODUCTS.forEach((product, index) => {
      if (index < 10) {
        extended.push({
          ...product,
          id: `${product.id}-var${index}`,
          price: product.price + (Math.random() * 2 - 1),
          rating: Math.min(5, Math.max(3, product.rating + (Math.random() * 0.6 - 0.3))),
          reviews: product.reviews + Math.floor(Math.random() * 100),
        });
      }
    });
    return extended;
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.badge.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      // Note: Products don't have category field yet, so this is placeholder logic
      // In real app, you'd filter by product.categoryId
    }

    // Price range filter
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Rating filter
    filtered = filtered.filter((p) => p.rating >= minRating);

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
      default:
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return filtered;
  }, [allProducts, searchQuery, selectedCategories, priceRange, minRating, sortBy]);

  const toggleCategory = (categoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPriceRange([0, 50]);
    setMinRating(0);
    setSortBy('popular');
  };

  const activeFiltersCount =
    selectedCategories.length + (priceRange[0] > 0 || priceRange[1] < 50 ? 1 : 0) + (minRating > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-paper">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-navy via-[#1a2847] to-navy text-white py-8 md:py-12 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-yellow rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-yellow/50 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-white/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        ></div>

        <div className="max-w-[1320px] mx-auto px-6 relative z-10">
          <div className="flex items-center justify-between gap-8">
            {/* Left Content */}
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                <div className="inline-flex items-center gap-2 bg-yellow/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-[12px] font-bold border border-yellow/30">
                  <Icon name="sparkles" size={14} className="text-yellow" />
                  <span className="text-yellow">{filteredProducts.length}</span>
                  <span className="text-white/90">produits</span>
                </div>
              </div>

              <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight mb-2">
                Notre catalogue <span className="text-yellow">complet</span>
              </h1>

              <p className="text-white/80 text-[15px] leading-relaxed">
                Explorez nos <span className="font-bold text-white">2 000+ produits</span> frais et secs.
                Filtrez par catégorie, prix ou note.
              </p>
            </div>

            {/* Right Stats - Inline */}
            <div className="hidden md:flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <div className="font-display font-bold text-2xl text-yellow">120</div>
                <div className="text-[10px] text-white/70 uppercase tracking-wider">Producteurs</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <div className="font-display font-bold text-2xl text-yellow">2h</div>
                <div className="text-[10px] text-white/70 uppercase tracking-wider">Livraison</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <div className="font-display font-bold text-2xl text-yellow">4.8★</div>
                <div className="text-[10px] text-white/70 uppercase tracking-wider">Note</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
            <path
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
              fill="#F8F6F3"
            />
          </svg>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-white border-b border-line sticky top-[73px] z-30 shadow-sm">
        <div className="max-w-[1320px] mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 flex items-center bg-paper border-2 border-navy rounded-full overflow-hidden transition-all hover:shadow-lg">
              <div className="pl-5 pr-3 text-navy">
                <Icon name="search" size={20} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 py-3 outline-none text-[15px] bg-transparent text-navy placeholder:text-muted"
                placeholder="Rechercher un produit, une marque..."
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 text-navy/50 hover:text-navy transition-colors"
                >
                  <Icon name="close" size={18} />
                </button>
              )}
            </div>

            {/* Toggle Filters Button (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden btn-navy px-4 py-3 rounded-full flex items-center gap-2"
            >
              <Icon name="menu" size={18} />
              Filtres
              {activeFiltersCount > 0 && (
                <span className="bg-yellow text-navy min-w-[20px] h-[20px] rounded-full text-[11px] font-bold flex items-center justify-center px-1.5">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* View Mode Toggle */}
            <div className="hidden md:flex items-center bg-paper border border-line rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  viewMode === 'grid' ? 'bg-navy text-white' : 'text-navy/50 hover:text-navy'
                }`}
              >
                <Icon name="grid" size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  viewMode === 'list' ? 'bg-navy text-white' : 'text-navy/50 hover:text-navy'
                }`}
              >
                <Icon name="list" size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-6 py-8 md:py-12">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`${
              showFilters ? 'block' : 'hidden'
            } lg:block w-full lg:w-72 shrink-0 space-y-6 lg:sticky lg:top-[180px] self-start`}
          >
            {/* Filter Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-navy text-xl">Filtres</h2>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-[13px] text-navy/60 hover:text-navy font-medium transition-colors"
                >
                  Réinitialiser
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-line p-5">
              <h3 className="font-display font-bold text-navy text-[15px] mb-4 flex items-center gap-2">
                <Icon name="tag" size={16} />
                Catégories
              </h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <label
                    key={cat.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-paper transition-colors cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.id)}
                      onChange={() => toggleCategory(cat.id)}
                      className="w-4 h-4 rounded border-2 border-navy text-navy focus:ring-2 focus:ring-yellow"
                    />
                    <span className="text-[20px]">{cat.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] text-navy font-medium">{cat.name}</div>
                      <div className="text-[11px] text-navy/50">{cat.count} produits</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="bg-white rounded-2xl border border-line p-5">
              <h3 className="font-display font-bold text-navy text-[15px] mb-4 flex items-center gap-2">
                <Icon name="tag" size={16} />
                Prix
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[14px] text-navy/70">
                  <span>{priceRange[0]}€</span>
                  <span>{priceRange[1]}€</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-paper rounded-full appearance-none cursor-pointer accent-navy"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                    className="px-3 py-2 border border-line rounded-lg text-[13px] text-navy focus:border-navy outline-none"
                    placeholder="Min"
                  />
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 50])}
                    className="px-3 py-2 border border-line rounded-lg text-[13px] text-navy focus:border-navy outline-none"
                    placeholder="Max"
                  />
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="bg-white rounded-2xl border border-line p-5">
              <h3 className="font-display font-bold text-navy text-[15px] mb-4 flex items-center gap-2">
                <Icon name="star" size={16} className="text-yellow" />
                Note minimum
              </h3>
              <div className="space-y-2">
                {[4, 3, 2, 1, 0].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-paper transition-colors cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === rating}
                      onChange={() => setMinRating(rating)}
                      className="w-4 h-4 text-navy focus:ring-2 focus:ring-yellow"
                    />
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Icon
                          key={i}
                          name="star"
                          size={14}
                          className={i < rating ? 'text-yellow' : 'text-navy/20'}
                          fill={i < rating ? '#FFD93D' : 'none'}
                        />
                      ))}
                      {rating > 0 && <span className="text-[13px] text-navy/70 ml-1">& plus</span>}
                      {rating === 0 && <span className="text-[13px] text-navy/70 ml-1">Toutes les notes</span>}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="text-[14px] text-navy/70">
                <span className="font-semibold text-navy">{filteredProducts.length}</span> produit
                {filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[13px] text-navy/60">Trier par :</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-line rounded-full text-[13px] text-navy font-medium bg-white hover:border-navy focus:border-navy outline-none cursor-pointer"
                >
                  <option value="popular">Popularité</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="name">Nom A-Z</option>
                  <option value="rating">Meilleures notes</option>
                </select>
              </div>
            </div>

            {/* Results */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto rounded-full bg-navy/5 flex items-center justify-center mb-6">
                  <Icon name="search" size={36} className="text-navy/30" />
                </div>
                <h3 className="font-display font-bold text-navy text-2xl mb-3">Aucun produit trouvé</h3>
                <p className="text-[14px] text-navy/60 mb-6">
                  Essayez de modifier vos filtres ou votre recherche
                </p>
                <button onClick={clearFilters} className="btn-yellow px-6 py-3 text-[14px] font-bold">
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                    : 'flex flex-col gap-4'
                }
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} onAdd={onAdd} index={index} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default CataloguePage;
