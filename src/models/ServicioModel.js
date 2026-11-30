import {pool} from "../config/db-connect.js";

import { serviciosQueries, productosQueries} from "../bbdd/consultas.js"
import { createService } from "../controller/sevicioController.js";

export const Servicio = {
  // Obtener todos los cursos
  async findAll() {
    try {
        const query = await serviciosQueries.getAllServicices()
        const resp = await pool.query(query);
    } catch (error) {
        throw error
    }
    
  },

  async createService(nombre, descripcion) {
    const query = `
      INSERT INTO servicios (nombre, descripcion)
      VALUES ($1, COALESCE($2, 'Sin descripción'))
      RETURNING *;
    `;
    const values = [nombre, descripcion];
    const result = await pool.query(query, values);
    return result.rows[0]; // Devuelve el registro recién creado
  }

}
