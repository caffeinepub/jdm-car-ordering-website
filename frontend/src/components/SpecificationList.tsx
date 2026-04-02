import type { Car } from '../backend';
import { Separator } from '@/components/ui/separator';

interface SpecificationListProps {
  car: Car;
}

export default function SpecificationList({ car }: SpecificationListProps) {
  return (
    <div className="bg-muted/30 rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">SPECIFICATIONS</h2>
      
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-sm text-muted-foreground mb-2">ENGINE & PERFORMANCE</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Engine</span>
              <span className="font-medium">{car.engine}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transmission</span>
              <span className="font-medium">{car.transmission}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Drivetrain</span>
              <span className="font-medium">{car.drivetrain}</span>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-bold text-sm text-muted-foreground mb-2">EXTERIOR & INTERIOR</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Exterior Color</span>
              <span className="font-medium">{car.exteriorColor}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Interior Color</span>
              <span className="font-medium">{car.interiorColor}</span>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-bold text-sm text-muted-foreground mb-2">VEHICLE DETAILS</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">VIN</span>
              <span className="font-medium font-mono text-sm">{car.vin}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mileage</span>
              <span className="font-medium">{car.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Condition Grade</span>
              <span className="font-medium">{car.conditionGrade.toString()}/5</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Location</span>
              <span className="font-medium">{car.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
