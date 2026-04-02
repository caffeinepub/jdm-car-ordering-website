import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import type { SortOption } from '../pages/InventoryPage';

interface CarFiltersProps {
  make: string;
  setMake: (value: string) => void;
  model: string;
  setModel: (value: string) => void;
  yearMin: string;
  setYearMin: (value: string) => void;
  yearMax: string;
  setYearMax: (value: string) => void;
  priceMin: string;
  setPriceMin: (value: string) => void;
  priceMax: string;
  setPriceMax: (value: string) => void;
  sortOption: SortOption;
  setSortOption: (value: SortOption) => void;
}

export default function CarFilters({
  make,
  setMake,
  model,
  setModel,
  yearMin,
  setYearMin,
  yearMax,
  setYearMax,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  sortOption,
  setSortOption,
}: CarFiltersProps) {
  const clearFilters = () => {
    setMake('');
    setModel('');
    setYearMin('');
    setYearMax('');
    setPriceMin('');
    setPriceMax('');
    setSortOption(null);
  };

  const hasFilters = make || model || yearMin || yearMax || priceMin || priceMax || sortOption;

  return (
    <div className="bg-muted/30 rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">FILTERS</h2>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-2" /> Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Label htmlFor="make">Make</Label>
          <Input
            id="make"
            placeholder="e.g., Toyota"
            value={make}
            onChange={(e) => setMake(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="model">Model</Label>
          <Input
            id="model"
            placeholder="e.g., Supra"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="yearMin">Year Range</Label>
          <div className="flex space-x-2">
            <Input
              id="yearMin"
              type="number"
              placeholder="Min"
              value={yearMin}
              onChange={(e) => setYearMin(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Max"
              value={yearMax}
              onChange={(e) => setYearMax(e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="priceMin">Price Range ($)</Label>
          <div className="flex space-x-2">
            <Input
              id="priceMin"
              type="number"
              placeholder="Min"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Max"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Label htmlFor="sort">Sort By</Label>
        <Select value={sortOption || ''} onValueChange={(value) => setSortOption(value as SortOption)}>
          <SelectTrigger id="sort" className="w-full md:w-64">
            <SelectValue placeholder="Select sorting" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="year-newest">Year: Newest First</SelectItem>
            <SelectItem value="year-oldest">Year: Oldest First</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
