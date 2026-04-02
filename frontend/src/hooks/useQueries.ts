import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Car, Order, BuyerInfo, OrderStatus, UserProfile, UserRole } from '../backend';

// Car Queries
export function useGetAllCars(enabled: boolean = true) {
  const { actor, isFetching } = useActor();

  return useQuery<Car[]>({
    queryKey: ['cars'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCars();
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

export function useGetCar(carId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Car | null>({
    queryKey: ['car', carId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCar(carId);
    },
    enabled: !!actor && !isFetching && !!carId,
  });
}

export function useSearchCars(
  make: string | null,
  model: string | null,
  yearRange: [bigint, bigint] | null,
  priceRange: [number, number] | null,
  enabled: boolean = true
) {
  const { actor, isFetching } = useActor();

  return useQuery<Car[]>({
    queryKey: ['searchCars', make, model, yearRange ? [yearRange[0].toString(), yearRange[1].toString()] : null, priceRange],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchCars(make, model, yearRange, priceRange);
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

// Order Queries
export function useGetAllOrders() {
  const { actor, isFetching } = useActor();

  return useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ carId, buyerInfo }: { carId: string; buyerInfo: BuyerInfo }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.placeOrder(carId, buyerInfo);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: OrderStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateOrderStatus(orderId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// User Role Query
export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['userRole'],
    queryFn: async () => {
      if (!actor) return 'guest' as UserRole;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}
