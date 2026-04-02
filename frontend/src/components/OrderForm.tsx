import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { usePlaceOrder, useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import type { BuyerInfo } from '../backend';
import { toast } from 'sonner';

interface OrderFormProps {
  carId: string;
  onCancel: () => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  shippingAddress: string;
}

export default function OrderForm({ carId, onCancel }: OrderFormProps) {
  const navigate = useNavigate();
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();
  const { mutate: saveProfile } = useSaveCallerUserProfile();
  const { mutate: placeOrder, isPending } = usePlaceOrder();
  const [saveProfileChecked, setSaveProfileChecked] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: userProfile || undefined,
  });

  const onSubmit = (data: FormData) => {
    const buyerInfo: BuyerInfo = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      shippingAddress: data.shippingAddress,
    };

    // Save profile if checkbox is checked and profile doesn't exist
    if (saveProfileChecked && !userProfile) {
      saveProfile(buyerInfo);
    }

    placeOrder(
      { carId, buyerInfo },
      {
        onSuccess: (order) => {
          toast.success('Order placed successfully!');
          navigate({ to: '/order-confirmation', search: { orderId: order.id } });
        },
        onError: (error) => {
          toast.error('Failed to place order. Please try again.');
          console.error('Order error:', error);
        },
      }
    );
  };

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="bg-muted/30 rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">BUYER INFORMATION</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            {...register('name', { required: 'Name is required' })}
            placeholder="John Doe"
          />
          {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                message: 'Invalid phone number',
              },
            })}
            placeholder="+1 (555) 123-4567"
          />
          {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <Label htmlFor="shippingAddress">Shipping Address *</Label>
          <Textarea
            id="shippingAddress"
            {...register('shippingAddress', { required: 'Shipping address is required' })}
            placeholder="123 Main St, City, State, ZIP"
            rows={3}
          />
          {errors.shippingAddress && (
            <p className="text-sm text-destructive mt-1">{errors.shippingAddress.message}</p>
          )}
        </div>

        {!userProfile && (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="saveProfile"
              checked={saveProfileChecked}
              onChange={(e) => setSaveProfileChecked(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="saveProfile" className="text-sm cursor-pointer">
              Save this information for future orders
            </Label>
          </div>
        )}

        <div className="flex space-x-4 pt-4">
          <Button type="submit" disabled={isPending} className="flex-1">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Placing Order...
              </>
            ) : (
              'Confirm Order'
            )}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
