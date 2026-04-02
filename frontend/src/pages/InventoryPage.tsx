import { useState } from 'react';
import { useGetAllCars, useSearchCars } from '../hooks/useQueries';
import CarCard from '../components/CarCard';
import CarFilters from '../components/CarFilters';
import { Loader2 } from 'lucide-react';
import { sortByPrice, sortByYear } from '../utils/carSorting';
import type { Car } from '../backend';

export type SortOption = 'price-asc' | 'price-desc' | 'year-newest' | 'year-oldest' | null;

export default function InventoryPage() {
  const [make, setMake] = useState<string>('');
  const [model, setModel] = useState<string>('');
  const [yearMin, setYearMin] = useState<string>('');
  const [yearMax, setYearMax] = useState<string>('');
  const [priceMin, setPriceMin] = useState<string>('');
  const [priceMax, setPriceMax] = useState<string>('');
  const [sortOption, setSortOption] = useState<SortOption>(null);

  const hasFilters = !!(make || model || yearMin || yearMax || priceMin || priceMax);

  const yearRange: [bigint, bigint] | null =
    yearMin && yearMax ? [BigInt(yearMin), BigInt(yearMax)] : null;
  const priceRange: [number, number] | null =
    priceMin && priceMax ? [parseFloat(priceMin), parseFloat(priceMax)] : null;

  const { data: allCars, isLoading: allCarsLoading } = useGetAllCars(!hasFilters);
  const { data: searchResults, isLoading: searchLoading } = useSearchCars(
    make || null,
    model || null,
    yearRange,
    priceRange,
    hasFilters
  );

  const isLoading = hasFilters ? searchLoading : allCarsLoading;
  const cars = hasFilters ? searchResults : allCars;

  // Apply client-side sorting
  let sortedCars: Car[] = cars || [];
  if (sortOption && sortedCars.length > 0) {
    switch (sortOption) {
      case 'price-asc':
        sortedCars = sortByPrice(sortedCars, 'asc');
        break;
      case 'price-desc':
        sortedCars = sortByPrice(sortedCars, 'desc');
        break;
      case 'year-newest':
        sortedCars = sortByYear(sortedCars, 'newest');
        break;
      case 'year-oldest':
        sortedCars = sortByYear(sortedCars, 'oldest');
        break;
    }
  }

  return (
    <div className="container py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black mb-4">INVENTORY</h1>
        <p className="text-lg text-muted-foreground">
          Browse our selection of premium JDM vehicles available for import
        </p>
      </div>

      <CarFilters
        make={make}
        setMake={setMake}
        model={model}
        setModel={setModel}
        yearMin={yearMin}
        setYearMin={setYearMin}
        yearMax={yearMax}
        setYearMax={setYearMax}
        priceMin={priceMin}
        setPriceMin={setPriceMin}
        priceMax={priceMax}
        setPriceMax={setPriceMax}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : sortedCars.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No cars found matching your criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
