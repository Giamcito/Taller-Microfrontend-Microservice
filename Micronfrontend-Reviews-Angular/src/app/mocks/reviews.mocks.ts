import { Review } from '../interfaces/reviews.interface';

export const REVIEWS_MOCK: Review[] = [
    {
        id: 1,
        author: 'Carlos Ramirez',
        comment: 'Llegó en buen estado y a tiempo.',
        rating: 5,
        status: 'approved',
    },
    {
        id: 2,
        author: 'Ana Gomez',
        comment: 'La calidad fue aceptable, pero esperaba más.',
        rating: 3,
        status: 'pending',
    },
];