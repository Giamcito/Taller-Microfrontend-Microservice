/**
 * @openapi
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       description: Representa una orden del sistema
 *       required:
 *         - id
 *         - customer
 *         - total
 *         - status
 *       properties:
 *         id:
 *           type: number
 *           example: 1
 *         customer:
 *           type: string
 *           example: Carlos Ramirez
 *         total:
 *           type: number
 *           example: 320.75
 *         status:
 *           type: string
 *           enum:
 *             - created
 *             - paid
 *             - shipped
 *             - cancelled
 *           example: created
 */
export { };
