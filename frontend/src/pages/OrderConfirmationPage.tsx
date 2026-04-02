import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/order-confirmation' }) as { orderId?: string };

  useEffect(() => {
    if (!search.orderId) {
      navigate({ to: '/inventory' });
    }
  }, [search.orderId, navigate]);

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-4xl font-black mb-4">ORDER CONFIRMED!</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Thank you for your order. We've received your request and will contact you shortly with next steps.
        </p>
        {search.orderId && (
          <div className="bg-muted/30 rounded-lg p-6 mb-8">
            <p className="text-sm text-muted-foreground mb-2">Order Number</p>
            <p className="text-2xl font-bold">{search.orderId}</p>
          </div>
        )}
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-4">What's Next?</h2>
          <div className="text-left space-y-3 text-muted-foreground">
            <p>✓ Our team will verify your order details</p>
            <p>✓ We'll contact you within 24 hours to confirm</p>
            <p>✓ You'll receive updates on your car's import status</p>
            <p>✓ Track your order anytime in the Orders section</p>
          </div>
        </div>
        <div className="mt-12 space-x-4">
          <Button onClick={() => navigate({ to: '/orders' })}>View My Orders</Button>
          <Button variant="outline" onClick={() => navigate({ to: '/inventory' })}>
            Browse More Cars
          </Button>
        </div>
      </div>
    </div>
  );
}
