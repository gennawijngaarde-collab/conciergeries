import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const markets = [
  {
    name: 'Afrique',
    path: '/afrique',
    description:
      'AfriHost, l’annuaire des conciergeries Airbnb en Afrique, avec des fiches pour les 19 pays référencés, du Maroc à l’Afrique australe.',
  },
  {
    name: 'Caraïbes',
    path: '/caraibes',
    description:
      'L’annuaire des conciergeries Airbnb dans les îles caribéennes, de la Guadeloupe et la Martinique jusqu’à Aruba, la Barbade et les îles Caïmans.',
  },
  {
    name: 'Amérique du Sud',
    path: '/amerique-du-sud',
    description:
      'L’annuaire des conciergeries Airbnb en Amérique du Sud, du Brésil et de l’Argentine jusqu’au Pérou, à la Colombie et à la Guyane.',
  },
];

export default function Internationale() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Badge className="mb-4 bg-white/15 text-white border-white/20 hover:bg-white/20">
            Annuaire
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">Internationale</h1>
          <p className="text-lg text-blue-100 leading-relaxed max-w-3xl">
            Les conciergeries hors de France. L’Afrique, les Caraïbes et l’Amérique du Sud ont chacune leur annuaire.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {markets.map((market) => (
            <Card key={market.path} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{market.name}</h2>
                <p className="text-sm text-gray-600 mb-4">{market.description}</p>
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                  <Link to={market.path}>Voir l’annuaire {market.name}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
