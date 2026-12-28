import countriesJson from './countries.json';
import listingsJson from './listings.json';

export type AfriHostCountry = {
  code: string;
  nom: string;
  nomFr: string;
  drapeau: string;
  villes: string[];
};

export type AfriHostListing = {
  id: string;
  nom: string;
  pays: string;
  ville: string;
  description: string;
  services: string[];
  siteWeb?: string;
  commission?: string;
  telephone?: string;
  whatsapp?: string;
  email?: string;
};

export const afriHostCountries = countriesJson as AfriHostCountry[];
export const afriHostListings = listingsJson as AfriHostListing[];

export function getAfriHostCountry(code: string) {
  return afriHostCountries.find((country) => country.code === code);
}
