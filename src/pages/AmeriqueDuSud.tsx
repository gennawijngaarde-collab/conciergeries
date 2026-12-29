import { useMemo, useState } from 'react';
import {
  Building2,
  Filter,
  Globe,
  Mail,
  MapPin,
  Percent,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import {
  ameriqueDuSudCountries,
  ameriqueDuSudListings,
  getAmeriqueDuSudCountry,
  type AmeriqueDuSudListing,
} from '@/data/amerique-du-sud';

function countryName(code: string) {
  return getAmeriqueDuSudCountry(code)?.nomFr || code;
}

function countryFlag(code: string) {
  return getAmeriqueDuSudCountry(code)?.drapeau || '🏳️';
}

function ListingCard({ listing }: { listing: AmeriqueDuSudListing }) {
  const extraServices = listing.services.length - 5;

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200 overflow-hidden flex flex-col h-full gap-0 py-0">
      <CardHeader className="pb-3 pt-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge variant="secondary" className="bg-teal-100 text-teal-800 hover:bg-teal-200">
                <span className="mr-1">{countryFlag(listing.pays)}</span>
                {countryName(listing.pays)}
              </Badge>
              <Badge variant="outline" className="text-slate-600">
                <MapPin className="w-3 h-3 mr-1" />
                {listing.ville}
              </Badge>
            </div>
            <CardTitle className="text-lg font-bold text-slate-800 group-hover:text-teal-700 transition-colors">
              {listing.nom}
            </CardTitle>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Star className="w-5 h-5 text-teal-600" />
          </div>
        </div>
        <CardDescription className="text-slate-600 line-clamp-2 mt-2">
          {listing.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col pb-6">
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Services proposés
          </h4>
          <ul className="space-y-1.5">
            {listing.services.slice(0, 5).map((service) => (
              <li key={service} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-1.5 flex-shrink-0" />
                <span className="line-clamp-1">{service}</span>
              </li>
            ))}
            {extraServices > 0 && (
              <li className="text-sm text-teal-700 font-medium">
                +{extraServices} services supplémentaires
              </li>
            )}
          </ul>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
          {listing.commission && (
            <div className="flex items-center gap-2 text-sm">
              <Percent className="w-4 h-4 text-teal-600" />
              <span className="text-slate-700 font-medium">{listing.commission}</span>
            </div>
          )}
          {listing.telephone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-slate-400" />
              <a href={`tel:${listing.telephone.replace(/\s/g, '')}`} className="text-slate-600 hover:text-teal-700">
                {listing.telephone}
              </a>
            </div>
          )}
          {listing.whatsapp && <WhatsAppLink number={listing.whatsapp} />}
          {listing.email && (
            <div className="flex items-center gap-2 text-sm min-w-0">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <a href={`mailto:${listing.email}`} className="text-slate-600 truncate hover:text-teal-700">
                {listing.email}
              </a>
            </div>
          )}
          {listing.siteWeb && (
            <a
              href={listing.siteWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-teal-700 hover:text-teal-800 font-medium mt-3 pt-2 border-t border-slate-100"
            >
              <Globe className="w-4 h-4" />
              Visiter le site web
              <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function AmeriqueDuSud() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const filteredListings = useMemo(() => {
    let results = ameriqueDuSudListings;
    if (selectedCountry) {
      results = results.filter((listing) => listing.pays === selectedCountry);
    }
    if (query) {
      const needle = query.toLowerCase();
      results = results.filter((listing) => {
        const country = getAmeriqueDuSudCountry(listing.pays);
        const haystack = [
          listing.nom,
          listing.ville,
          listing.description,
          listing.commission || '',
          country?.nomFr || '',
          country?.nom || '',
          ...listing.services,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(needle);
      });
    }
    return results;
  }, [selectedCountry, query]);

  const countryCount = new Set(ameriqueDuSudListings.map((listing) => listing.pays)).size;
  const cityCount = new Set(ameriqueDuSudListings.map((listing) => listing.ville)).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <section className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Amérique du Sud
                </h1>
                <p className="text-sm text-slate-500">Annuaire des conciergeries Airbnb en Amérique du Sud</p>
              </div>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Rechercher une conciergerie..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="pl-10 w-full"
                aria-label="Rechercher une conciergerie"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Filtrer par pays :</span>
            {selectedCountry && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setSelectedCountry(null)}
                className="text-teal-700 hover:text-teal-800"
              >
                Réinitialiser
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {ameriqueDuSudCountries.map((country) => {
              const count = ameriqueDuSudListings.filter((listing) => listing.pays === country.code).length;
              const selected = selectedCountry === country.code;
              return (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => setSelectedCountry(selected ? null : country.code)}
                  className={`
                    relative flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200
                    ${
                      selected
                        ? 'bg-teal-50 border-teal-300 shadow-md ring-2 ring-teal-200'
                        : 'bg-white border-slate-200 hover:border-teal-300 hover:shadow-md cursor-pointer'
                    }
                  `}
                >
                  <span className="text-2xl">{country.drapeau}</span>
                  <div className="flex flex-col items-start">
                    <span className={`text-sm font-medium ${selected ? 'text-teal-900' : 'text-slate-700'}`}>
                      {country.nomFr}
                    </span>
                    <span className={`text-xs ${selected ? 'text-teal-700' : 'text-slate-500'}`}>
                      {count} conciergerie{count > 1 ? 's' : ''}
                    </span>
                  </div>
                  {selected && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-500 rounded-full border-2 border-white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white border-0 gap-0 py-0">
            <CardContent className="p-4">
              <div className="text-3xl font-bold">{ameriqueDuSudListings.length}</div>
              <div className="text-sm text-teal-50">Conciergeries référencées</div>
            </CardContent>
          </Card>
          <Card className="bg-white border-slate-200 gap-0 py-0">
            <CardContent className="p-4">
              <div className="text-3xl font-bold text-slate-800">{countryCount}</div>
              <div className="text-sm text-slate-500">Pays couverts</div>
            </CardContent>
          </Card>
          <Card className="bg-white border-slate-200 gap-0 py-0">
            <CardContent className="p-4">
              <div className="text-3xl font-bold text-slate-800">{cityCount}</div>
              <div className="text-sm text-slate-500">Villes desservies</div>
            </CardContent>
          </Card>
          <Card className="bg-white border-slate-200 gap-0 py-0">
            <CardContent className="p-4">
              <div className="text-3xl font-bold text-slate-800">24/7</div>
              <div className="text-sm text-slate-500">Support disponible</div>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center justify-between mb-6 gap-4">
          <h2 className="text-xl font-semibold text-slate-800">
            {selectedCountry ? (
              <span className="flex items-center gap-2">
                Conciergeries en {countryName(selectedCountry)}
                <span className="text-2xl">{countryFlag(selectedCountry)}</span>
              </span>
            ) : (
              'Toutes les conciergeries'
            )}
          </h2>
          <span className="text-sm text-slate-500">
            {filteredListings.length} résultat{filteredListings.length > 1 ? 's' : ''}
          </span>
        </div>

        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-700 mb-2">Aucune conciergerie trouvée</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              {selectedCountry
                ? "Aucune conciergerie n'est encore répertoriée pour ce pays. Essayez un autre pays ou contactez-nous pour ajouter votre conciergerie."
                : "Aucune conciergerie ne correspond à votre recherche. Essayez avec d'autres termes."}
            </p>
            {selectedCountry && (
              <Button type="button" variant="outline" onClick={() => setSelectedCountry(null)} className="mt-4">
                Voir toutes les conciergeries
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="bg-slate-900 text-slate-400 py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-teal-400" />
              <span className="text-white font-semibold">Amérique du Sud</span>
            </div>
            <p className="text-sm">
              Annuaire des conciergeries Airbnb en Amérique du Sud © {new Date().getFullYear()}
            </p>
            <p className="text-xs">Données collectées à des fins informatives</p>
          </div>
        </div>
      </div>
    </div>
  );
}
