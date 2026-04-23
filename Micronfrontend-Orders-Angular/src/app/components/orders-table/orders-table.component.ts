import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BadgeAtom, BadgeType } from '@brejcha13320/design-system-bootstrap';
import { Order, OrderStatus } from '../../interfaces/orders.interface';

/**
 * Componente de tabla de ordenes.
 *
 * Se utiliza para mostrar un listado de ordenes en una tabla.
 *
 * @remarks
 * Este componente recibe las ordenes desde un componente padre
 * a través del Input `orders` y utiliza el mapeo `statusMap`
 * para asignar colores a los badges según la categoría.
 *
 * Forma parte de la capa de presentación de la aplicación y se considera
 * un **organismo** dentro del sistema de diseño atómico.
 *
 * @example
 * ```html
 * <app-orders-table [orders]="ordersList"></app-orders-table>
 * ```
 */
@Component({
  selector: 'app-orders-table',
  templateUrl: './orders-table.component.html',
  imports: [BadgeAtom, CurrencyPipe],
})
export class OrdersTableComponent {
  /**
   * Listado de ordenes que se mostrarán en la tabla.
   * @type {Order[]}
   * @remarks
   * Este Input permite pasar un array de ordenes desde un componente padre.
   */
  @Input() orders: Order[] = [];
  /**
   * Mapeo de estados de ordenes a tipos de Badge.
   * @type {Record<OrderStatus, BadgeType>}
   * @remarks
   * Se utiliza para asignar colores de badges a cada estado:
   * - 'created' → 'secondary'
   * - 'paid' → 'success'
   * - 'shipped' → 'primary'
   * - 'cancelled' → 'danger'
   *
   * Esto permite que en la tabla cada orden tenga un badge visual
   * de forma clara para el usuario.
   */
  statusMap: Record<OrderStatus, BadgeType> = {
    created: 'secondary',
    paid: 'success',
    shipped: 'primary',
    cancelled: 'danger',
  };
}
