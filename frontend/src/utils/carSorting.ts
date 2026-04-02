import type { Car } from '../backend';

export function sortByPrice(cars: Car[], order: 'asc' | 'desc'): Car[] {
  return [...cars].sort((a, b) => {
    return order === 'asc' ? a.price - b.price : b.price - a.price;
  });
}

export function sortByYear(cars: Car[], order: 'newest' | 'oldest'): Car[] {
  return [...cars].sort((a, b) => {
    const yearA = Number(a.year);
    const yearB = Number(b.year);
    return order === 'newest' ? yearB - yearA : yearA - yearB;
  });
}
