export interface Order {
  id: number;
  customer: string;
  total: number;
  status: OrderStatus;
}

export type OrderStatus = 'created' | 'paid' | 'shipped' | 'cancelled';
