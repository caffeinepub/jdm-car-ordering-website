import { useGetCar, useUpdateOrderStatus } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import OrderStatusBadge from './OrderStatusBadge';
import type { Order, OrderStatus } from '../backend';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface OrderCardProps {
  order: Order;
  isAdmin: boolean;
}

export default function OrderCard({ order, isAdmin }: OrderCardProps) {
  const { data: car, isLoading: carLoading } = useGetCar(order.carId);
  const { mutate: updateStatus, isPending } = useUpdateOrderStatus();

  const handleStatusChange = (newStatus: string) => {
    updateStatus(
      { orderId: order.id, status: newStatus as OrderStatus },
      {
        onSuccess: () => {
          toast.success('Order status updated successfully');
        },
        onError: () => {
          toast.error('Failed to update order status');
        },
      }
    );
  };

  const orderDate = new Date(Number(order.orderDate) / 1000000);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">Order #{order.id}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {orderDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
      </CardHeader>
      <CardContent>
        {carLoading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : car ? (
          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <img
                src={
                  car.images.length > 0
                    ? car.images[0].getDirectURL()
                    : '/assets/generated/car-placeholder.dim_400x300.png'
                }
                alt={`${car.make} ${car.model}`}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-bold">
                  {car.year.toString()} {car.make} {car.model}
                </h3>
                <p className="text-lg font-bold text-primary">${car.price.toLocaleString('en-US')}</p>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <h4 className="font-bold text-sm mb-2">Buyer Information</h4>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="text-muted-foreground">Name:</span> {order.buyerInfo.name}
                </p>
                <p>
                  <span className="text-muted-foreground">Email:</span> {order.buyerInfo.email}
                </p>
                <p>
                  <span className="text-muted-foreground">Phone:</span> {order.buyerInfo.phone}
                </p>
                <p>
                  <span className="text-muted-foreground">Address:</span> {order.buyerInfo.shippingAddress}
                </p>
              </div>
            </div>

            {isAdmin && (
              <div className="border-t border-border pt-4">
                <label className="text-sm font-medium mb-2 block">Update Status</label>
                <Select value={order.status} onValueChange={handleStatusChange} disabled={isPending}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="inTransit">In Transit</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        ) : (
          <p className="text-muted-foreground">Car information not available</p>
        )}
      </CardContent>
    </Card>
  );
}
