import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import type { Car } from '../backend';
import { Gauge, Calendar } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const imageUrl = car.images.length > 0 
    ? car.images[0].getDirectURL() 
    : '/assets/generated/car-placeholder.dim_400x300.png';

  return (
    <Link to="/cars/$carId" params={{ carId: car.id }}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={`${car.make} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-lg mb-1">
            {car.year.toString()} {car.make} {car.model}
          </h3>
          <p className="text-2xl font-black text-primary mb-3">
            ${car.price.toLocaleString('en-US')}
          </p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center">
              <Gauge className="h-4 w-4 mr-1" />
              <span>{car.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{car.year.toString()}</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground">{car.location}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
