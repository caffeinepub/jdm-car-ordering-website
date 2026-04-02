import { Badge } from '@/components/ui/badge';
import type { OrderStatus } from '../backend';
import { Clock, CheckCircle, Truck, Package } from 'lucide-react';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Pending',
          variant: 'secondary' as const,
          icon: Clock,
          className: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
        };
      case 'confirmed':
        return {
          label: 'Confirmed',
          variant: 'default' as const,
          icon: CheckCircle,
          className: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
        };
      case 'inTransit':
        return {
          label: 'In Transit',
          variant: 'default' as const,
          icon: Truck,
          className: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
        };
      case 'delivered':
        return {
          label: 'Delivered',
          variant: 'default' as const,
          icon: Package,
          className: 'bg-green-500/10 text-green-600 dark:text-green-400',
        };
      default:
        return {
          label: 'Unknown',
          variant: 'outline' as const,
          icon: Clock,
          className: '',
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={config.className}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  );
}
