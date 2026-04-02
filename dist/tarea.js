"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    constructor(nombre, precio, stock) {
        if (precio < 0 || stock < 0) {
            throw new Error("No se permiten valores negativos");
        }
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
    aumentarStock(cantidad) {
        if (cantidad <= 0) {
            throw new Error("No se permiten valores negativos o cero");
        }
        this.stock += cantidad;
    }
    disminuirStock(cantidad) {
        if (cantidad <= 0) {
            throw new Error("Cantidad inválida");
        }
        if (this.stock - cantidad < 0) {
            throw new Error("No se permite disminuir por debajo de cero");
        }
        this.stock -= cantidad;
    }
    getStock() {
        return this.stock;
    }
    mostrarInformacion() {
        console.log("Nombre del producto: " + this.nombre);
        console.log("Precio del producto: $" + this.precio);
        console.log("Cantidad en stock: " + this.stock);
    }
}
class Carrito {
    constructor() {
        this.productos = [];
        this.total = 0;
    }
    agregarProducto(producto, cantidad) {
        if (cantidad <= 0) {
            throw new Error("Cantidad inválida");
        }
        if (producto.getStock() < cantidad) {
            throw new Error("No hay suficiente stock disponible");
        }
        producto.disminuirStock(cantidad);
        this.productos.push({ producto, cantidad });
        this.calcularTotal();
    }
    eliminarProducto(producto) {
        this.productos = this.productos.filter(p => p.producto !== producto);
        this.calcularTotal();
    }
    calcularTotal() {
        this.total = 0;
        for (let item of this.productos) {
            this.total += item.producto.precio * item.cantidad;
        }
    }
    mostrarDetalle() {
        console.log("🛒 Carrito:");
        this.productos.forEach(item => {
            console.log(item.producto.nombre +
                " x" + item.cantidad +
                " = $" + (item.producto.precio * item.cantidad));
        });
        console.log("Total: $" + this.total);
    }
}
const prod1 = new Producto("Manzana", 0.5, 25);
const prod2 = new Producto("Banano", 0.3, 20);
const carrito = new Carrito();
prod1.aumentarStock(10);
prod1.disminuirStock(5);
carrito.agregarProducto(prod1, 10);
carrito.agregarProducto(prod2, 5);
carrito.mostrarDetalle();
prod1.mostrarInformacion();
prod2.mostrarInformacion();
//# sourceMappingURL=tarea.js.map