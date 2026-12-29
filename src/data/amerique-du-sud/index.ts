import countriesJson from './countries.json';
import listingsJson from './listings.json';

export type AmeriqueDuSudCountry = {
  code: string;
  nom: string;
  nomFr: string;
  drapeau: string;
  villes: string[];
};

export type AmeriqueDuSudListing = {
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

export const ameriqueDuSudCountries = countriesJson as AmeriqueDuSudCountry[];
export const ameriqueDuSudListings = listingsJson as AmeriqueDuSudListing[];

export function getAmeriqueDuSudCountry(code: string) {
  return ameriqueDuSudCountries.find((country) => country.code === code);
}
