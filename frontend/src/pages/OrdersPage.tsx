import { useGetAllOrders, useGetCallerUserRole } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Loader2 } from 'lucide-react';
import OrderCard from '../components/OrderCard';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function OrdersPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: orders, isLoading: ordersLoading } = useGetAllOrders();
  const { data: userRole, isLoading: roleLoading } = useGetCallerUserRole();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated && !roleLoading) {
      navigate({ to: '/' });
    }
  }, [isAuthenticated, roleLoading, navigate]);

  if (!isAuthenticated) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-8">Please login to view your orders.</p>
        <Button onClick={() => navigate({ to: '/' })}>Go Home</Button>
      </div>
    );
  }

  if (ordersLoading || roleLoading) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isAdmin = userRole === 'admin';

  return (
    <div className="container py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black mb-4">
          {isAdmin ? 'ALL ORDERS' : 'MY ORDERS'}
        </h1>
        <p className="text-lg text-muted-foreground">
          {isAdmin ? 'Manage all customer orders' : 'Track your car import orders'}
        </p>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground mb-8">No orders found</p>
          <Button onClick={() => navigate({ to: '/inventory' })}>Browse Inventory</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} isAdmin={isAdmin} />
          ))}
        </div>
      )}
    </div>
  );
}
