export const serviciosQueries= {
    getAllServicices:`SELECT FROM sericios`,
    getServiciceById:`SELECT FROM sericios WHERE id = $1`,
    createServicice:`INSERT INTO servicios (nombre, descripcion) VALUES ($1,$2)`,
    updateServicice:`UPDATE`,
    deleteServiciceById:`DELETE FROM servicios`,
    
}

export const productosproductosQueries= {
    getAllProducts:`SELECT FROM Productos`,
    getProductById:`SELECT FROM Productos WHERE id = $1`,
    createProduct:`INSERT INTO Productos (nombre, descripcion) VALUES ($1,$2)`,
    updateProduct:`UPDATE`,
    deleteProductById:`DELETE FROM Productos`,
    
}