import { Component, inject } from '@angular/core';
import { AlertComponent } from '../../components/alert/alert.component';
import { ReviewsTableComponent } from '../../components/reviews-table/reviews-table.component';
import { Review } from '../../interfaces/reviews.interface';
import { State } from '../../interfaces/state.interface';
import { ReviewsService } from '../../services/reviews/reviews.service';

/**
 * Componente contenedor de reseñas.
 *
 * Se utiliza para gestionar y mostrar un listado de reseñas.
 *
 * @remarks
 * Este componente se encarga de consumir el servicio `ReviewsService`
 * para obtener las reseñas y pasarlas al componente de tabla.
 * Forma parte de la capa de presentación de la aplicación.
 *
 */
@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.page.html',
  imports: [ReviewsTableComponent, AlertComponent],
})
export class ReviewsPage {
  /**
  * Listado de reseñas obtenidas desde el servicio.
  * @type {Review[]}
   */
  reviews: Review[] = [];
  /**
   * Estado actual del componente.
   *
   * @default 'init'
   */
  state: State = 'init';

  /**
  * Servicio para obtener reseñas.
   * @remarks
   * Se inyecta utilizando la función `inject()` de Angular.
   */
  private reviewsService = inject(ReviewsService);

  /**
  * Inicializa el componente y carga las reseñas.
   * @remarks
  * Se suscribe al método `getAllReviews()` del servicio y
  * asigna los datos recibidos a la propiedad `reviews`.
   */
  ngOnInit(): void {
    this.state = 'loading';
    this.reviewsService.getAllReviews(10).subscribe({
      next: (reviews) => {
        this.reviews = reviews;
        this.state = 'success';
      },
      error: (error) => {
        console.error(error);
        this.state = 'error';
      },
    });
  }
}