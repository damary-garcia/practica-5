class Producto {
    nombre: string;
    precio: number;
    private stock: number;

    constructor(nombre: string, precio: number, stock: number) {
        if (precio < 0 || stock < 0) {
            throw new Error("No se permiten valores negativos");
        }

        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    aumentarStock(cantidad: number): void {
        if (cantidad <= 0) {
            throw new Error("No se permiten valores negativos o cero");
        }

        this.stock += cantidad;
    }

    disminuirStock(cantidad: number): void {
        if (cantidad <= 0) {
            throw new Error("Cantidad inválida");
        }

        if (this.stock - cantidad < 0) {
            throw new Error("No se permite disminuir por debajo de cero");
        }

        this.stock -= cantidad;
    }

    getStock(): number {
        return this.stock;
    }

    mostrarInformacion(): void {
        console.log("Nombre del producto: " + this.nombre);
        console.log("Precio del producto: $" + this.precio);
        console.log("Cantidad en stock: " + this.stock);
    }
}

class Carrito {
    private productos: { producto: Producto; cantidad: number }[] = [];
    private total: number = 0;

    agregarProducto(producto: Producto, cantidad: number): void {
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

    eliminarProducto(producto: Producto): void {
        this.productos = this.productos.filter(p => p.producto !== producto);
        this.calcularTotal();
    }

    private calcularTotal(): void {
        this.total = 0;

        for (let item of this.productos) {
            this.total += item.producto.precio * item.cantidad;
        }
    }

    mostrarDetalle(): void {
        console.log("🛒 Carrito:");

        this.productos.forEach(item => {
            console.log(
                item.producto.nombre +
                " x" + item.cantidad +
                " = $" + (item.producto.precio * item.cantidad)
            );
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
