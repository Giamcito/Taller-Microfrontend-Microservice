import { faker } from '@faker-js/faker';

interface Order {
  id: number;
  customer: string;
  total: number;
  status: OrderStatus;
}

type OrderStatus = 'created' | 'paid' | 'shipped' | 'cancelled';

/**
 * Servicio encargado de la generación y gestión de ordenes.
 *
 * @remarks
 * Este servicio utiliza la librería `faker` para generar ordenes
 * ficticios, principalmente con fines de prueba o demostración.
 */
export class OrdersService {

  /**
   * Lista de estados disponibles para las ordenes.
   *
   * @remarks
   * Se utiliza para asignar aleatoriamente un estado
   * a cada orden generada.
   */
  private orderStatuses: OrderStatus[] = [
    'created',
    'paid',
    'shipped',
    'cancelled',
  ];

  /**
   * Obtiene un listado de ordenes generadas dinámicamente.
   *
   * @param countOrders Cantidad de ordenes a generar
   * @returns Promesa que resuelve un arreglo de ordenes
   *
   * @example
   * ```ts
   * const orders = await ordersService.getAllOrders(5);
   * ```
   */
  public async getAllOrders(countOrders: number): Promise<Order[]> {
    const orders: Promise<Order>[] = [];

    for (let i = 1; i <= countOrders; i++) {
      orders.push(this.generateOrder(i));
    }

    return Promise.all(orders);
  }

  /**
   * Genera una orden ficticia.
   *
   * @param id Identificador único de la orden
   * @returns Promesa que resuelve una orden generada
   */
  private generateOrder(id: number): Promise<Order> {
    return Promise.resolve({
      id,
      customer: faker.person.fullName(),
      total: faker.number.float({ min: 10, max: 2000, fractionDigits: 2 }),
      status: faker.helpers.arrayElement(this.orderStatuses),
    });
  }
}
