import { Order } from '../interfaces/orders.interface';

export const ORDERS_MOCK: Order[] = [
    {
        id: 1,
        customer: 'Carlos Ramirez',
        total: 120.5,
        status: 'created',
    },
    {
        id: 2,
        customer: 'Ana Gomez',
        total: 340.0,
        status: 'paid',
    }
];