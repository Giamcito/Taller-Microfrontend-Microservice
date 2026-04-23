import { faker } from '@faker-js/faker';
import { Review, ReviewStatus } from '../../../domain/interfaces/reviews.interface';

/**
 * Servicio encargado de la generación y gestión de reseñas.
 *
 * @remarks
 * Este servicio utiliza la librería `faker` para generar reseñas
 * ficticios, principalmente con fines de prueba o demostración.
 */
export class ReviewsService {

  /**
  * Lista de estados disponibles para las reseñas.
   *
   * @remarks
   * Se utiliza para asignar aleatoriamente un estado
   * a cada reseña generada.
   */
  private reviewStatuses: ReviewStatus[] = [
    'pending',
    'approved',
    'rejected',
  ];

  /**
  * Obtiene un listado de reseñas generadas dinámicamente.
   *
  * @param countReviews Cantidad de reseñas a generar
  * @returns Promesa que resuelve un arreglo de reseñas
   *
   * @example
   * ```ts
   * const reviews = await reviewsService.getAllReviews(5);
   * ```
   */
  public async getAllReviews(countReviews: number): Promise<Review[]> {
    const reviews: Promise<Review>[] = [];

    for (let i = 1; i <= countReviews; i++) {
      reviews.push(this.generateReview(i));
    }

    return Promise.all(reviews);
  }

  /**
   * Genera una reseña ficticia.
   *
   * @param id Identificador único de la reseña
   * @returns Promesa que resuelve una reseña generada
   */
  private generateReview(id: number): Promise<Review> {
    return Promise.resolve({
      id,
      author: faker.person.fullName(),
      comment: faker.lorem.sentence(),
      rating: faker.number.int({ min: 1, max: 5 }),
      status: faker.helpers.arrayElement(this.reviewStatuses),
    });
  }
}
