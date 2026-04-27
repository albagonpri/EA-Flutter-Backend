import express from 'express';
import controller from '../controllers/Tarea';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Tareas
 *     description: Endpoints para gestión de tareas
 */

/**
 * @openapi
 * /tareas/{tareaId}/estado:
 *   patch:
 *     summary: Actualiza el estado de una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: tareaId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [todo, in_progress, done]
 *                 example: in_progress
 *     responses:
 *       200:
 *         description: Estado actualizado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tarea'
 *       400:
 *         description: Estado inválido
 *       404:
 *         description: Tarea no encontrada
 *       422:
 *         description: Validación fallida (Joi)
 */
router.patch('/:tareaId/estado', ValidateJoi(Schemas.tarea.updateEstado), controller.updateEstado);

export default router;
