/**
 * @openapi
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       description: Representa una reseña del sistema
 *       required:
 *         - id
 *         - author
 *         - comment
 *         - rating
 *         - status
 *       properties:
 *         id:
 *           type: number
 *           example: 1
 *         author:
 *           type: string
 *           example: Carlos Ramirez
 *         comment:
 *           type: string
 *           example: El producto llegó antes de lo esperado.
 *         rating:
 *           type: number
 *           example: 5
 *         status:
 *           type: string
 *           enum:
 *             - pending
 *             - approved
 *             - rejected
 *           example: approved
 */
export { };

