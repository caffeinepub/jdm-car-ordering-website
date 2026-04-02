import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Car {
    id: string;
    vin: string;
    model: string;
    mileage: number;
    drivetrain: string;
    conditionGrade: bigint;
    make: string;
    importFees: number;
    year: bigint;
    exteriorColor: string;
    transmission: string;
    price: number;
    location: string;
    engine: string;
    interiorColor: string;
    images: Array<ExternalBlob>;
}
export interface BuyerInfo {
    name: string;
    email: string;
    shippingAddress: string;
    phone: string;
}
export interface Order {
    id: string;
    status: OrderStatus;
    carId: string;
    orderDate: bigint;
    buyerInfo: BuyerInfo;
}
export interface UserProfile {
    name: string;
    email: string;
    shippingAddress: string;
    phone: string;
}
export enum OrderStatus {
    pending = "pending",
    inTransit = "inTransit",
    delivered = "delivered",
    confirmed = "confirmed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCar(car: Car): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteCar(id: string): Promise<void>;
    getAllCars(): Promise<Array<Car>>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCar(id: string): Promise<Car | null>;
    getOrdersByStatus(status: OrderStatus): Promise<Array<Order>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(carId: string, buyerInfo: BuyerInfo): Promise<Order>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchCars(make: string | null, model: string | null, yearRange: [bigint, bigint] | null, priceRange: [number, number] | null): Promise<Array<Car>>;
    updateCar(car: Car): Promise<void>;
    updateOrderStatus(orderId: string, status: OrderStatus): Promise<void>;
}
