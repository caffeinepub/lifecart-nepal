import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface CheckoutData {
    paymentMethod: PaymentMethod;
    country: string;
    name: string;
    email: string;
    address: string;
    phone: string;
}
export interface CheckoutResult {
    total: number;
    paymentInstructions: string;
    orderId: string;
}
export interface Cart {
    id: string;
    items: Array<CartItem>;
}
export interface CartItem {
    productId: string;
    quantity: bigint;
}
export interface CheckoutRequest {
    cart: Cart;
    checkoutData: CheckoutData;
}
export interface Product {
    id: string;
    inventory: bigint;
    name: string;
    description: string;
    comparePrice?: number;
    timestamp: Time;
    category: string;
    rating?: number;
    price: number;
    images: Array<string>;
}
export enum PaymentMethod {
    PayPal = "PayPal",
    eSewa = "eSewa"
}
export interface backendInterface {
    confirmPayment(orderId: string, paymentReference: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getProduct(productId: string): Promise<Product>;
    getProductPage(sortBy: string | null, page: bigint | null, pageSize: bigint | null): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    searchProducts(searchText: string, maxResults: bigint | null): Promise<Array<Product>>;
    startCheckout(request: CheckoutRequest): Promise<CheckoutResult>;
}
