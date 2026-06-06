import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

function ChintelLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFD93D] via-[#FFF4CC] to-[#FFE8A3]">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Decorative fruits */}
        <div className="absolute top-10 left-10 w-32 h-32 opacity-80 animate-float" style={{ animationDelay: '0s' }}>
          <div className="text-8xl">🍓</div>
        </div>
        <div className="absolute top-20 right-20 w-28 h-28 opacity-80 animate-float" style={{ animationDelay: '1s' }}>
          <div className="text-7xl">🫐</div>
        </div>
        <div className="absolute bottom-40 left-20 w-24 h-24 opacity-70 animate-float" style={{ animationDelay: '2s' }}>
          <div className="text-6xl">🥝</div>
        </div>
        <div className="absolute top-1/2 right-10 w-20 h-20 opacity-70 animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="text-5xl">🌿</div>
        </div>

        {/* Header */}
        <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#8B4513] rounded-full flex items-center justify-center">
              <span className="text-white text-2xl">🌿</span>
            </div>
            <span className="font-display font-bold text-2xl text-[#0F1B3D]">Chintel</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[#0F1B3D] font-medium">
            <a href="#" className="hover:text-[#B8621B] transition">Régime</a>
            <a href="#" className="hover:text-[#B8621B] transition">Pansota</a>
            <a href="#" className="hover:text-[#B8621B] transition">Délarge</a>
            <a href="#" className="hover:text-[#B8621B] transition">Être Une</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-[#0F1B3D] hover:text-[#B8621B]">
              <Icon name="search" size={20} />
            </button>
            <button className="bg-[#B8621B] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#8B4513] transition">
              Cherchez
            </button>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
          <div className="max-w-xl">
            <p className="text-[#0F1B3D]/70 text-sm mb-4">Shappet, Fran 14 Pum 2010 –</p>
            <h1 className="font-display font-bold text-[#0F1B3D] text-7xl leading-[1.1] mb-6">
              Cayerce<br />
              Anfour Cour
            </h1>
            <p className="text-[#0F1B3D]/80 text-lg mb-8 max-w-md">
              Mainstrever ivel l'tanatskebeteriager vigourerte éréfération,
              kagirieck ana main on an grouda
            </p>
            <button className="bg-[#B8621B] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#8B4513] transition hover:scale-105 transform shadow-lg">
              Senthiaente
            </button>
            <p className="text-[#0F1B3D]/60 text-sm mt-4">Seelerient HE Novari</p>
          </div>
        </div>

        {/* Hero Image - Bowl of berries */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] z-20">
          <div className="relative w-full h-full">
            {/* Bowl */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-64 bg-gradient-to-br from-[#F5E6D3] to-[#E8D4B8] rounded-[50%] shadow-2xl overflow-hidden">
                {/* Berries */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute inset-8 flex flex-wrap items-center justify-center gap-2">
                    <div className="text-6xl">🍓</div>
                    <div className="text-5xl">🫐</div>
                    <div className="text-6xl">🍓</div>
                    <div className="text-5xl">🫐</div>
                    <div className="text-6xl">🍓</div>
                    <div className="text-4xl">🫐</div>
                    <div className="text-5xl">🍓</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Scattered fruits around bowl */}
            <div className="absolute -left-10 top-10 text-5xl animate-float">🍓</div>
            <div className="absolute -right-10 top-20 text-4xl animate-float" style={{ animationDelay: '0.5s' }}>🫐</div>
            <div className="absolute left-0 bottom-10 text-3xl animate-float" style={{ animationDelay: '1s' }}>🥜</div>
          </div>
        </div>
      </section>

      {/* Crty Berrival Section */}
      <section className="relative bg-gradient-to-b from-[#FFF4CC] to-[#F5E6D3] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-display font-bold text-[#0F1B3D] text-5xl mb-12">Crty Berrival</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
              <div className="flex gap-4 items-center">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow">
                  <span className="text-5xl">🥜</span>
                </div>
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow">
                  <span className="text-5xl">🌰</span>
                </div>
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow">
                  <span className="text-5xl">🥜</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-[#0F1B3D] text-3xl mb-4">Jappher Tolls</h3>
              <p className="text-[#0F1B3D]/70 leading-relaxed mb-6">
                Preycker maydire at enara exargheil hersenis recelte e gra antoposada.
                Almcreyt of ha enenceri velioryra alcentrel trielt Ana. Dalavia,
                thurt Indinogum conlertrie epi seireti.
              </p>
            </div>
          </div>

          {/* Product Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4B8] rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform">
              <div className="flex justify-center mb-6">
                <div className="text-8xl">🍒</div>
              </div>
              <h3 className="font-display font-bold text-[#0F1B3D] text-2xl mb-2">Sirgt Iderritive</h3>
              <p className="text-[#0F1B3D]/60 text-sm mb-4">Fresh toesbeckiena</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-[#0F1B3D]/50 text-sm">Seart</span>
                  <div className="font-display font-bold text-[#0F1B3D] text-3xl">€21€8</div>
                </div>
                <button className="bg-[#FFD93D] text-[#0F1B3D] px-6 py-2 rounded-full font-bold hover:bg-[#FFC700] transition">
                  Alliever
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4B8] rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform">
              <div className="flex justify-center mb-6">
                <div className="text-8xl">🥜</div>
              </div>
              <h3 className="font-display font-bold text-[#0F1B3D] text-2xl mb-2">Allicrone</h3>
              <p className="text-[#0F1B3D]/60 text-sm mb-4">Organic almonds</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-[#0F1B3D]/50 text-sm">Geart</span>
                  <div className="font-display font-bold text-[#0F1B3D] text-3xl">€323%</div>
                </div>
                <button className="bg-[#FFD93D] text-[#0F1B3D] px-6 py-2 rounded-full font-bold hover:bg-[#FFC700] transition">
                  Alliever
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4B8] rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform">
              <div className="flex justify-center mb-6">
                <div className="text-8xl">🥔</div>
              </div>
              <h3 className="font-display font-bold text-[#0F1B3D] text-2xl mb-2">Manalelulte</h3>
              <p className="text-[#0F1B3D]/60 text-sm mb-4">Avix</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-[#0F1B3D]/50 text-sm">Sent</span>
                  <div className="font-display font-bold text-[#0F1B3D] text-3xl">€497£</div>
                </div>
                <button className="bg-[#FFD93D] text-[#0F1B3D] px-6 py-2 rounded-full font-bold hover:bg-[#FFC700] transition">
                  Alliever
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alpitorton Section */}
      <section className="relative bg-gradient-to-br from-[#F5E6D3] to-[#E8D4B8] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-white rounded-full shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-9xl">🥜</div>
              </div>
            </div>

            <div>
              <span className="text-[#0F1B3D]/50 text-sm uppercase tracking-wider">Artion</span>
              <h2 className="font-display font-bold text-[#0F1B3D] text-5xl mb-6 mt-2">Alpitorton</h2>
              <p className="text-[#0F1B3D]/70 leading-relaxed mb-8">
                Peut turtizon Amenby incread new lepa-offictei
                penals tracerhilly estulstres mortes perrow ramut
                pentes iter aldinis total vabor
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cicco Section */}
      <section className="relative bg-gradient-to-br from-[#E8D4B8] to-[#F5E6D3] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-12 shadow-xl">
              <h2 className="font-display font-bold text-[#0F1B3D] text-5xl mb-8">Cicco</h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#FFD93D] rounded-full flex items-center justify-center">
                    <Icon name="check" size={14} className="text-[#0F1B3D]" />
                  </div>
                  <span className="text-[#0F1B3D]">Sentakerate néres lakisela</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#FFD93D] rounded-full flex items-center justify-center">
                    <Icon name="check" size={14} className="text-[#0F1B3D]" />
                  </div>
                  <span className="text-[#0F1B3D]">Finet cada Mare hilana</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="text-3xl">📱</span>
                <span className="text-3xl">💳</span>
                <span className="text-[#0F1B3D]/50 text-sm">88884888 / Gest</span>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="text-3xl">📧</span>
                <span className="text-3xl">📞</span>
                <span className="text-[#0F1B3D]/50 text-sm">Cherala</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-2xl">🔐</span>
                <span className="text-2xl">📊</span>
                <span className="text-[#0F1B3D]/50 text-sm">WCLAUSSIS/elule soment</span>
              </div>
            </div>

            <div>
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl mb-6">
                <span className="text-[#B8621B] font-bold text-sm uppercase tracking-wider">Presentation</span>
                <h3 className="font-display font-bold text-[#0F1B3D] text-4xl my-4">SEMOAI<br />HE PRIGHT</h3>
                <button className="bg-[#B8621B] text-white px-8 py-3 rounded-full font-bold hover:bg-[#8B4513] transition">
                  Punlucea
                </button>
              </div>

              <div className="flex gap-4">
                <div className="w-32 h-64 bg-[#FF6B35] rounded-3xl shadow-xl overflow-hidden flex items-center justify-center">
                  <span className="text-white font-bold text-sm text-center px-2">Orange Juice</span>
                </div>
                <div className="w-32 h-64 bg-[#FFD93D] rounded-3xl shadow-xl overflow-hidden flex items-center justify-center">
                  <span className="text-[#0F1B3D] font-bold text-sm text-center px-2">Mango Fresh</span>
                </div>
                <div className="w-32 h-64 bg-[#90EE90] rounded-3xl shadow-xl overflow-hidden flex items-center justify-center">
                  <span className="text-[#0F1B3D] font-bold text-sm text-center px-2">Green Mix</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* De Isopepternics Section */}
      <section className="relative bg-gradient-to-br from-[#FFD93D] via-[#FFF4CC] to-[#FFE8A3] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-display font-bold text-[#0F1B3D] text-6xl mb-12 text-center">De Isopepternics</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-[#D2691E] to-[#8B4513] rounded-[40px] shadow-2xl overflow-hidden flex items-center justify-center">
                <div className="text-[200px]">🥔</div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 text-6xl animate-float">🌿</div>
            </div>

            <div className="space-y-8">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6">
                <h4 className="font-bold text-[#0F1B3D] mb-2">Element Economic<br />Ingredients</h4>
                <p className="text-[#0F1B3D]/60 text-sm">Exil Ona</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-[#B8621B] font-bold text-2xl">€Ã</span>
                  <span className="text-[#0F1B3D]/50 line-through">€8.30</span>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6">
                <h4 className="font-bold text-[#0F1B3D] mb-2">Slow Ethycabriarge<br />vers (998)</h4>
                <p className="text-[#0F1B3D]/60 text-sm">Mest</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to MAM Link */}
      <section className="py-12 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#0F1B3D] text-white px-8 py-4 rounded-full font-bold hover:bg-[#1a2d5a] transition-all hover:scale-105 shadow-xl"
        >
          <Icon name="arrow-left" size={20} />
          Retour à MAM
        </Link>
      </section>
    </div>
  );
}

export default ChintelLanding;
