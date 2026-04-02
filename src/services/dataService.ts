export interface City {
  id: number;
  name: string;
  population: number;
  lat: number;
  lng: number;
}

import citiesData from '../data/usa_cities.json';

/**
 * DataService abstracts the data fetching logic.
 * Currently it returns static data, but it's designed to be easily 
 * replaced with API calls or database queries in Phase 2.
 */
export const dataService = {
  async getCities(): Promise<City[]> {
    // Simulate network delay to demonstrate async capability
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(citiesData as City[]);
      }, 500);
    });
  }
};
