import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-paper flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="text-9xl mb-8">🤷</div>
        <h1 className="font-display font-bold text-navy text-6xl mb-4">404</h1>
        <h2 className="font-display font-bold text-navy text-3xl mb-4">
          Oups, cette page n'existe pas
        </h2>
        <p className="text-navy/70 text-lg mb-8 max-w-md mx-auto">
          La page que vous recherchez a peut-être été déplacée ou n'existe plus.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-yellow px-7 py-4 text-[14px] font-bold inline-flex items-center gap-2 justify-center">
            <Icon name="arrow-left" size={16} />
            Retour à l'accueil
          </Link>
          <Link to="/contact" className="btn-outline px-7 py-4 text-[14px] font-semibold inline-flex items-center gap-2 justify-center">
            <Icon name="user" size={16} />
            Nous contacter
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-line">
          <p className="text-[13px] text-navy/60 mb-4">Pages populaires :</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/rayon/frais" className="text-[13px] text-navy hover:text-yellow font-medium">
              Fruits & Légumes
            </Link>
            <span className="text-navy/20">•</span>
            <Link to="/promos" className="text-[13px] text-navy hover:text-yellow font-medium">
              Promotions
            </Link>
            <span className="text-navy/20">•</span>
            <Link to="/recettes" className="text-[13px] text-navy hover:text-yellow font-medium">
              Recettes
            </Link>
            <span className="text-navy/20">•</span>
            <Link to="/pro" className="text-[13px] text-navy hover:text-yellow font-medium">
              MAM Pro
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
