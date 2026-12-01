// Importamos pool desde nuestro archivo de conexión.
// pool nos permite ejecutar consultas contra PostgreSQL.
import { pool } from "../config/pg-connect.js";

// Importamos las consultas SQL que hemos definido.
import { serviciosQueries } from "../bbdd/consultas.js";

// Creamos un objeto que contendrá los métodos
// que utilizaremos para trabajar con la tabla servicios.
export const ServicioModelo = {
  // obtener todos los servicios
  async findAll() {
    try {
      // Guardamos en query la consulta SQL que obtenemos de la propiedad getAllServicices.
      const query = serviciosQueries.getAllServices;

      // Ejecutamos la consulta contra PostgreSQL. Como en este caso no necesitamos enviar valores, solo pasamos query.
      // pool.query(), no tenemos que preocuparnos de abrir y cerrar conexiones manualmente.
      // El pool las gestiona por nonostros
      const result = await pool.query(query);

      // Devolvemos el array de registros encontrados. result.rows contiene los registros devueltos por PostgreSQL.
      return result.rows;
    } catch (error) {
      // Si se produce algún error, lo enviamos al controlador.
      throw error;
    }
  },
  // CREAR UN SERVICIO
  async create(nombre, descripcion) {
    try {
      // Guardamos la consulta SQL de creación, utilizamos la propiedad donde viene la query.
      const query = serviciosQueries.createService;

      // Creamos un array con los valores que necesitamos pasar a la consulta.
      // $1 recibirá nombre y $2 recibirá descripcion, que pasamos como parametros en la funcion create(nombre, descripcion).
      const values = [nombre, descripcion];

      // Ejecutamos la consulta enviando: La query y Los valores que sustituirán a los parámetros.
      const result = await pool.query(query, values);

      // Devolvemos el primer registro del array rows.
      // RETURNING *, en la query de la propiedad createService devuelve el servicio recién creado.
      return result.rows[0];
    } catch (error) {
      // Si se produce algún error, lo enviamos al controlador.
      throw error;
    }
  },
  // BUSCAR UN SERVICIO POR NOMBRE
  async findByName(serviceName) {
    try {
      // Guardamos la consulta SQL de búsqueda.
      const query = serviciosQueries.getServiceByName;

      // Creamos un array con el nombre que queremos buscar.
      // Este valor sustituirá al parámetro $1.
      const values = [serviceName];

      // Ejecutamos la consulta enviando la consulta y sus valores.
      const result = await pool.query(query, values);

      // Devolvemos los registros encontrados.
      // Si no encuentra ninguno, devolverá un array vacío.
      return result.rows;
    } catch (error) {
      // Si se produce algún error, lo enviamos al controlador.
      throw error;
    }
  },

  async findById(id) {
    try {
      // Guardamos la consulta SQL de búsqueda.
      const query = serviciosQueries.getServiceById;

      // Creamos un array con el nombre que queremos buscar.
      // Este valor sustituirá al parámetro $1.
      const values = [id];

      // Ejecutamos la consulta enviando la consulta y sus valores.
      const result = await pool.query(query, values);

      // Devolvemos los registros encontrados.
      // Si no encuentra ninguno, devolverá un array vacío.
      return result.rows;
    } catch (error) {
      // Si se produce algún error, lo enviamos al controlador.
      throw error;
    }
  },

  async updateServiceById(id, datosActualizar) {
    // Guardamos la consulta SQL.
    const query = serviciosQueries.updateServiceById;

    // Preparamos los valores para PostgreSQL.
    const values = [datosActualizar.nombre, datosActualizar.descripcion, id];

    // Ejecutamos la consulta.
    const result = await pool.query(query, values);

    // Devolvemos el registro actualizado.
    return result.rows;
  },

  async deleteServiceById(id) {
    try {
      // Guardamos la consulta SQL de búsqueda.
      const query = serviciosQueries.deleteServiceById;

      // Creamos un array con el nombre que queremos buscar.
      // Este valor sustituirá al parámetro $1.
      const values = [id];

      // Ejecutamos la consulta enviando la consulta y sus valores.
      const result = await pool.query(query, values);

      // Devolvemos los registros encontrados.
      // Si no encuentra ninguno, devolverá un array vacío.
      return result.rows;
    } catch (error) {
      // Si se produce algún error, lo enviamos al controlador.
      throw error;
    }
  },
};
