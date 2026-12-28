import countriesJson from './countries.json';
import listingsJson from './listings.json';

export type CaraibesIsland = {
  code: string;
  nom: string;
  nomFr: string;
  drapeau: string;
  villes: string[];
};

export type CaraibesListing = {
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

export const caraibesIslands = countriesJson as CaraibesIsland[];
export const caraibesListings = listingsJson as CaraibesListing[];

export function getCaraibesIsland(code: string) {
  return caraibesIslands.find((island) => island.code === code);
}
