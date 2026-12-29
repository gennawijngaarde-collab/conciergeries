import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, Facebook, Instagram, Pin, Twitter } from 'lucide-react';
import ProductHuntBadge from '@/components/ProductHuntBadge';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'Accueil', path: '/' },
      { label: 'Nos conciergeries', path: '/conciergeries' },
      { label: 'Outils Airbnb', path: '/outils-airbnb' },
      { label: 'Comparateur outils', path: '/outils-airbnb/comparateur' },
      { label: 'Obtenir des devis', path: '/devis' },
      { label: 'Blog', path: '/blog' },
      { label: 'PMS Cleanbnb', path: '/pms' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Devenir partenaire', path: '/devenir-partenaire' },
      { label: 'Contact', path: '/contact' },
      { label: 'Internationale', path: '/internationale' },
      { label: 'Afrique', path: '/afrique' },
      { label: 'Caraïbes', path: '/caraibes' },
      { label: 'Amérique du Sud', path: '/amerique-du-sud' },
    ],
    topCities: [
      { label: 'Paris', path: '/conciergeries?city=Paris' },
      { label: 'Nice', path: '/conciergeries?city=Nice' },
      { label: 'Lyon', path: '/conciergeries?city=Lyon' },
      { label: 'Marseille', path: '/conciergeries?city=Marseille' },
      { label: 'Bordeaux', path: '/conciergeries?city=Bordeaux' },
      { label: 'Saint-Quentin', path: '/conciergeries?city=Saint-Quentin' },
    ],
    resources: [
      { label: 'Choisir une conciergerie 2026', path: '/blog/choisir-conciergerie-airbnb-2026' },
      { label: 'Guide du débutant', path: '/blog/comment-choisir-conciergerie-airbnb-2025' },
      { label: 'Conciergerie Paris', path: '/conciergerie-paris' },
      { label: 'Conciergerie Lyon', path: '/conciergerie-lyon' },
      { label: 'Top PMS Airbnb', path: '/top-pms-airbnb' },
      { label: 'Guesty vs Hostaway', path: '/comparatif-guesty-vs-hostaway' },
      { label: 'Devenir Superhost', path: '/blog/comment-devenir-superhost-airbnb-guide' },
      { label: 'Optimiser son annonce', path: '/blog/optimiser-annonce-airbnb-reservations' },
      { label: 'Réglementation Airbnb', path: '/blog/reglementation-airbnb-france-2025' },
      { label: 'Guesty channel manager', path: '/blog/guesty-channel-manager-location-courte-duree' },
      { label: 'Meilleurs PMS', path: '/outils-airbnb/pms' },
      { label: 'Channel Managers', path: '/outils-airbnb/channel-manager' },
      { label: 'Cleanbnb PMS', path: '/pms' },
    ],
    legal: [
      { label: 'Mentions légales', path: '/mentions-legales' },
      { label: 'Politique de confidentialité', path: '/confidentialite' },
      { label: 'CGV', path: '/cgv' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl">Conciergeries</span>
                <span className="block text-sm text-blue-400">France</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              L'annuaire de référence des meilleures conciergeries Airbnb en France. 
              Trouvez le partenaire idéal pour maximiser vos revenus locatifs.
            </p>
            <div className="flex items-center gap-4 mb-5">
              <a href="https://pin.it/7hK20swqR" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                <Pin className="w-5 h-5" />
              </a>
              <a href="https://x.com/gwijngaard2630?s=21&t=j9_JQ_5rJBk1sWVAAOFakQ" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-sky-500 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/15cbwWXW4Po/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/ma_conciergerie_annuaire?igsh=cjZvZ29sZTN4ZHd4&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <ProductHuntBadge size="sm" />
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.path}>
                  {link.path.startsWith('http') ? (
                    <a href={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Top Cities */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Villes populaires</h3>
            <ul className="space-y-3">
              {footerLinks.topCities.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Ressources</h3>
            <ul className="space-y-3 mb-6">
              {footerLinks.resources.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-lg mb-4">Outils recommandés</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href="https://share.turno.com/69mvdcf"
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Turno (ménage & turnovers)
                </a>
              </li>
            </ul>

            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:contact@conciergeries-france.fr" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  contact@conciergeries-france.fr
                </a>
              </li>
              <li>
                <a href="tel:+33768661948" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  07 68 66 19 48
                </a>
              </li>
              <li>
                <span className="text-gray-400 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Arpajon (91290), Île-de-France
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              {currentYear} Conciergeries France. Tous droits réservés.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
              {footerLinks.legal.map((link) => (
                <Link key={link.path} to={link.path} className="text-gray-500 hover:text-white text-sm transition-colors py-1">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
