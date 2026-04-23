import { Routes } from '@angular/router';
import { ReviewsPage } from './pages/reviews/reviews.page';

/**
 * Definición de las rutas principales de la aplicación.
 *
 * @remarks
 * Este archivo contiene la configuración de enrutamiento
 * utilizada por Angular Router para mapear las URLs
 * a los componentes correspondientes.
 *
 * Incluye:
 * - Rutas de navegación principales
 * - Redirección por defecto para rutas no existentes
 *
 * @see {@link ReviewsPage}
 */
export const routes: Routes = [
  /**
  * Ruta de reseñas.
   *
   * @remarks
   * Renderiza el componente `ReviewsPage`, encargado
   * de mostrar y gestionar el listado de reseñas.
   */
  { path: '', loadComponent: () => import('./pages/reviews/reviews.page').then((m) => m.ReviewsPage) },
];