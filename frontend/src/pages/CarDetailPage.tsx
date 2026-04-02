import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetCar } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft } from 'lucide-react';
import ImageGallery from '../components/ImageGallery';
import SpecificationList from '../components/SpecificationList';
import ImportCostBreakdown from '../components/ImportCostBreakdown';
import OrderForm from '../components/OrderForm';
import { useState } from 'react';

export default function CarDetailPage() {
  const { carId } = useParams({ from: '/cars/$carId' });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: car, isLoading } = useGetCar(carId);
  const [showOrderForm, setShowOrderForm] = useState(false);

  const isAuthenticated = !!identity;

  if (isLoading) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Car Not Found</h1>
        <p className="text-muted-foreground mb-8">The car you're looking for doesn't exist.</p>
        <Button onClick={() => navigate({ to: '/inventory' })}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Inventory
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <Button variant="ghost" onClick={() => navigate({ to: '/inventory' })} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Inventory
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Images */}
        <div>
          <ImageGallery images={car.images} />
        </div>

        {/* Right Column - Details */}
        <div>
          <h1 className="text-4xl font-black mb-2">
            {car.year.toString()} {car.make} {car.model}
          </h1>
          <p className="text-2xl font-bold text-primary mb-6">
            ${car.price.toLocaleString('en-US')}
          </p>

          <div className="space-y-6">
            <SpecificationList car={car} />
            <ImportCostBreakdown price={car.price} importFees={car.importFees} />

            {showOrderForm ? (
              <OrderForm carId={car.id} onCancel={() => setShowOrderForm(false)} />
            ) : (
              <Button
                size="lg"
                className="w-full text-lg font-bold"
                onClick={() => {
                  if (!isAuthenticated) {
                    alert('Please login to place an order');
                    return;
                  }
                  setShowOrderForm(true);
                }}
              >
                Order This Car
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
