// ======================================
// SISTEMA DE GESTIÓN DE INVENTARIO
// Empresa: BroadSonick
// ======================================

// Inventario inicial
let inventario = [
    {
        nombre: "Laptop",
        categoria: "Tecnología",
        precio: 850.99,
        stock: 10
    },
    {
        nombre: "Mouse",
        categoria: "Accesorios",
        precio: 25.50,
        stock: 30
    },
    {
        nombre: "Teclado",
        categoria: "Accesorios",
        precio: 45.99,
        stock: 20
    }
];

// ================================
// FUNCIONES
// ================================

// Agregar producto
function agregarProducto(nombre, categoria, precio, stock) {

    if (!nombre || precio <= 0 || stock < 0) {
        console.log("Datos inválidos.");
        return;
    }

    inventario.push({
        nombre: nombre.trim(),
        categoria,
        precio,
        stock
    });

    console.log("Producto agregado correctamente.");
}

// Eliminar producto
function eliminarProducto(nombre) {

    let indice = inventario.findIndex(
        producto => producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (indice !== -1) {
        inventario.splice(indice, 1);
        console.log("Producto eliminado.");
    } else {
        console.log("Producto no encontrado.");
    }
}

// Actualizar producto
function actualizarProducto(nombre, nuevoPrecio, nuevoStock) {

    let producto = inventario.find(
        producto => producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (producto) {
        producto.precio = nuevoPrecio;
        producto.stock = nuevoStock;

        console.log("Producto actualizado.");
    } else {
        console.log("Producto no encontrado.");
    }
}

// Buscar producto
function buscarProducto(nombre) {

    let producto = inventario.find(
        producto => producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (producto) {
        console.log(producto);
    } else {
        console.log("Producto no encontrado.");
    }
}

// Calcular valor total
function calcularValorTotal() {

    let total = 0;

    for (let i = 0; i < inventario.length; i++) {
        total += inventario[i].precio * inventario[i].stock;
    }

    return total;
}

// Mostrar inventario usando while
function mostrarInventario() {

    let i = 0;

    while (i < inventario.length) {

        console.log(
            inventario[i].nombre.toUpperCase(),
            "-",
            inventario[i].categoria,
            "- Precio: $",
            inventario[i].precio,
            "- Stock:",
            inventario[i].stock
        );

        i++;
    }
}

// Calcular impuesto 19%
function calcularImpuesto(precio) {

    let impuesto = precio * 0.19;

    return Math.round(impuesto * 100) / 100;
}

// ================================
// PRUEBAS DEL SISTEMA
// ================================

console.log("=== INVENTARIO INICIAL ===");
mostrarInventario();

console.log("\n=== AGREGAR PRODUCTO ===");
agregarProducto("Monitor", "Tecnología", 199.99, 15);

console.log("\n=== INVENTARIO ACTUALIZADO ===");
mostrarInventario();

console.log("\n=== ACTUALIZAR PRODUCTO ===");
actualizarProducto("Mouse", 30, 25);

console.log("\n=== BUSCAR PRODUCTO ===");
buscarProducto("Mouse");

console.log("\n=== ELIMINAR PRODUCTO ===");
eliminarProducto("Teclado");

console.log("\n=== INVENTARIO FINAL ===");
mostrarInventario();

console.log("\n=== VALOR TOTAL INVENTARIO ===");
console.log("$", calcularValorTotal());

console.log("\n=== IMPUESTO DE LAPTOP ===");

let impuestoLaptop = calcularImpuesto(850.99);

console.log("Impuesto:", impuestoLaptop);