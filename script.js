    // Objeto productos (HASH)
let productos = {
    electronica: {
        p1: { nombre: "PC", precio: 12000, stock: 5 },
        p2: { nombre: "Celular", precio: 8000, stock: 10 },
        p3: { nombre: "Audífonos", precio: 1500, stock: 20 }
    },
    ropa: {
        p1: { nombre: "Camiseta", precio: 300, stock: 15 },
        p2: { nombre: "Pantalón", precio: 700, stock: 8 },
        p3: { nombre: "Sueter", precio: 900, stock: 6 }
    },
    alimentos: {
        p1: { nombre: "Manzanas", precio: 50, stock: 30 },
        p2: { nombre: "Leche", precio: 25, stock: 40 },
        p3: { nombre: "Pan", precio: 20, stock: 50 }
    }
};

//Recorrer categorias y productos
for (let categoria in productos) {
    console.log("Categoría:", categoria);

    for (let prod in productos[categoria]) {
        console.log("   Producto:", productos[categoria][prod]);
    }
}

//Creamos el select de productos
const select = document.getElementById("categoriaSelect");
const lista = document.getElementById("listaProductos");

function cargarCategorias() {
    select.innerHTML = "";
    for (let categoria in productos) {
        let option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        select.appendChild(option);
    }
}

cargarCategorias();

//Mostrar productos al seleccionar
function mostrarProductos() {
    lista.innerHTML = "";
    let categoria = select.value;

    for (let prod in productos[categoria]) {
        let p = productos[categoria][prod];
        let li = document.createElement("li");
        li.textContent = `${p.nombre} - $${p.precio} - Stock: ${p.stock}`;
        lista.appendChild(li);
    }
}

select.addEventListener("change", mostrarProductos);
mostrarProductos(); 

// Esportar a Json
document.getElementById("exportarBtn").addEventListener("click", () => {
    let data = JSON.stringify(productos, null, 2);
    let blob = new Blob([data], { type: "application/json" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "productos.json";
    a.click();  
});

//Importar json
document.getElementById("importarInput").addEventListener("change", (event) => {
    let file = event.target.files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onload = (e) => {
        productos = JSON.parse(e.target.result);
        cargarCategorias();
        mostrarProductos();
        alert("Productos importados correctamente");
    };
    reader.readAsText(file);
});
