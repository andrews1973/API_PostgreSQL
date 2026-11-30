// ========================================
// DEFINICIÓN DEL ESQUEMA Y MODELO
// ========================================

// Importamos Schema y model de Mongoose.
import { Schema, model } from "mongoose";


// ========================================
// 1. CREAR EL SCHEMA
// ========================================

// Define la estructura de los documentos de la colección Productos.
// Establece los tipos de datos y las reglas de validación.

const ProductosSchema = new Schema({
    nombre: {
        type: String,
        required: true, // Campo obligatorio.
        unique: true,   // No permite nombres duplicados.
        trim: true      // Elimina espacios al inicio y al final.
    },
    descripcion: {
        type: String,
        required: true, // Campo obligatorio.
        default: "Sin descripción" // Valor por defecto si no se proporciona.
    }
});


// ========================================
// 2. CREAR Y EXPORTAR EL MODELO
// ========================================

// Creamos el modelo Producto utilizando ProductosSchema.
// Mongoose relacionará el modelo con la colección "productos"
// (convierte automáticamente el nombre a plural y minúsculas).

export const Producto = model("Producto", ProductosSchema);


// UTILIZAR EL MODELO EN LOS CONTROLADORES

// Importamos el modelo donde necesitemos trabajar con la colección:
//
// import { Producto } from "../models/ProductoModel.js";
//
// El modelo permite realizar operaciones CRUD:
//
// Producto.find()                  → Buscar todos los productos.
// Producto.create(datos)           → Crear un producto.
// Producto.findById(id)            → Buscar un producto por su ID.
// Producto.findByIdAndUpdate(id)   → Actualizar un producto.
// Producto.findByIdAndDelete(id)  → Eliminar un producto.
