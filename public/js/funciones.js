const productos = [
  {
    id: 1,
    nombre: "Camisa Blanca",
    precio: 89.9,
    imagen: "img/productos/camisa.png",
    categoria: "Moda Hombre",
    subcategoria: "Ropa",
  },
  {
    id: 2,
    nombre: "Jean Slim Fit Hombre",
    precio: 129.5,
    imagen: "img/productos/jean.png",
    categoria: "Moda Hombre",
    subcategoria: "Marcas de Jeans",
  },
  {
    id: 3,
    nombre: "Zapatillas Running Pro",
    precio: 199.0,
    imagen: "img/productos/zapatillas.png",
    categoria: "Zapatos",
    subcategoria: "Zapatillas",
  },
  {
    id: 20,
    nombre: "Short Deportivo",
    precio: 59.9,
    imagen: "img/productos/shortdeportivo.png",
    categoria: "Moda Hombre",
    subcategoria: "Ropa",
  },
  {
    id: 21,
    nombre: "Short Adidas",
    precio: 99.9,
    imagen: "img/productos/shortdeportivoadidas.png",
    categoria: "Moda Hombre",
    subcategoria: "Marcas",
  },
  {
    id: 22,
    nombre: "Chaqueta Surf",
    precio: 99.9,
    imagen: "img/productos/chaquetasurf.png",
    categoria: "Moda Hombre",
    subcategoria: "Marcas Surf",
  },
  {
    id: 23,
    nombre: "Cadena de Oro",
    precio: 99.9,
    imagen: "img/productos/accesorio.png",
    categoria: "Moda Hombre",
    subcategoria: "Accesorios",
  },
  {
    id: 24,
    nombre: "Boxer Hombre Algodón",
    precio: 99.9,
    imagen: "img/productos/boxer.png",
    categoria: "Moda Hombre",
    subcategoria: "Ropa Interior y Pijamas",
  },
  {
    id: 25,
    nombre: "Lencería Roja",
    precio: 99.9,
    imagen: "img/productos/lenceria.png",
    categoria: "Moda Mujer",
    subcategoria: "Lencería y Ropa Interior",
  },
  {
    id: 26,
    nombre: "Jean Mujer Clásico",
    precio: 99.9,
    imagen: "img/productos/jeanmujer.png",
    categoria: "Moda Mujer",
    subcategoria: "Solo Jeans",
  },
  {
    id: 27,
    nombre: "Polo mujer Levi`s",
    precio: 99.9,
    imagen: "img/productos/pololevis.png",
    categoria: "Moda Mujer",
    subcategoria: "Marcas Destacadas",
  },
  {
    id: 28,
    nombre: "Polo Estilo Urbano Mujer",
    precio: 99.9,
    imagen: "img/productos/polomujerurbano.png",
    categoria: "Moda Mujer",
    subcategoria: "Marcas Urbanas y Surf",
  },
  {
    id: 29,
    nombre: "Bikini Mujer",
    precio: 99.9,
    imagen: "img/productos/bikini.png",
    categoria: "Moda Mujer",
    subcategoria: "Ropas de Baño",
  },
  {
    id: 30,
    nombre: "Vestido Floral Niña",
    precio: 99.9,
    imagen: "img/productos/vestidoniña.png",
    categoria: "Moda Infantil",
    subcategoria: "Ropas Niñas 2-8",
  },
  {
    id: 31,
    nombre: "Shorts Juveniles Niña",
    precio: 99.9,
    imagen: "img/productos/shortmujerjoven.png",
    categoria: "Moda Infantil",
    subcategoria: "Ropas Niñas 8-16",
  },
  {
    id: 32,
    nombre: "Polo Dinosaurio Niño",
    precio: 99.9,
    imagen: "img/productos/polodinosaurio.png",
    categoria: "Moda Infantil",
    subcategoria: "Ropas Niños 2-8",
  },
  {
    id: 33,
    nombre: "Buzo Deportivo Niño",
    precio: 99.9,
    imagen: "img/productos/buzoadolescente.png",
    categoria: "Moda Infantil",
    subcategoria: "Ropas Niños 8-16",
  },
  {
    id: 34,
    nombre: "Enterizo Algodón Bebé",
    precio: 99.9,
    imagen: "img/productos/enterizobebe.png",
    categoria: "Moda Infantil",
    subcategoria: "Ropas para bebé",
  },
  {
    id: 35,
    nombre: "Polo Camisero niño",
    precio: 1.5,
    imagen: "img/productos/liquidacion.png",
    categoria: "Moda Infantil",
    subcategoria: "Liquidación",
  },
  {
    id: 36,
    nombre: "Zapato Mujer Negro",
    precio: 99.9,
    imagen: "img/productos/zapatomujer.png",
    categoria: "Zapatos",
    subcategoria: "Zapatos Mujer",
  },
  {
    id: 4,
    nombre: "Zapato Hombre Negro",
    precio: 99.9,
    imagen: "img/productos/zapatohombre.png",
    categoria: "Zapatos",
    subcategoria: "Zapatos Hombre",
  },
  {
    id: 37,
    nombre: "Vomero 5 Hombre",
    precio: 99.9,
    imagen: "img/productos/vomero5.png",
    categoria: "Zapatos",
    subcategoria: "Zapatillas",
  },
  {
    id: 38,
    nombre: "Zapato Niño",
    precio: 99.9,
    imagen: "img/productos/zapatoniño.png",
    categoria: "Zapatos",
    subcategoria: "Zapatos Niños",
  },
  {
    id: 39,
    nombre: "Zapatillas Blancas Chunky",
    precio: 99.9,
    imagen: "img/productos/tendencia.png",
    categoria: "Zapatos",
    subcategoria: "Tendencias",
  },
  {
    id: 40,
    nombre: "Zapatillas Vans Old Skool",
    precio: 99.9,
    imagen: "img/productos/vans.png",
    categoria: "Zapatos",
    subcategoria: "Marcas Destacadas",
  },
];

// -------------------- AGREGAR AL CARRITO --------------------
function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const existente = carrito.find((item) => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert("Producto agregado al carrito.");
}

// -------------------- CATEGORÍAS DINÁMICAS PARA index.html --------------------
function mostrarCategorias() {
  const categorias = {
    "Moda Hombre": [
      "Ropa",
      "Ropa Interior y Pijamas",
      "Marcas",
      "Marcas de Jeans",
      "Marcas Urbanas",
      "Marcas Surf",
      "Accesorios",
    ],
    "Moda Mujer": [
      "Ropa",
      "Lencería y Ropa Interior",
      "Solo Jeans",
      "Marcas de Jeans",
      "Marcas Destacadas",
      "Marcas Urbanas y Surf",
      "Ropas de Baño",
    ],
    "Moda Infantil": [
      "Ropas Niñas 2-8",
      "Ropas Niñas 8-16",
      "Ropas Niños 2-8",
      "Ropas Niños 8-16",
      "Ropas para bebé",
      "Liquidación",
      "Marcas Destacadas",
    ],
    Zapatos: [
      "Tendencias",
      "Zapatillas",
      "Zapatos Mujer",
      "Zapatos Hombre",
      "Zapatos Niños",
      "Marcas Destacadas",
    ],
  };

  const contenedor = document.getElementById("contenedor-categorias");
  if (!contenedor) return;

  const ul = document.createElement("ul");
  ul.classList.add("menu-horizontal");

  for (const [categoria, subcategorias] of Object.entries(categorias)) {
    const li = document.createElement("li");

    const toggle = document.createElement("button");
    toggle.classList.add("categoria-toggle");
    toggle.textContent = categoria;
    toggle.onclick = () => {
      // En móvil: toggle para desplegar
      toggle.classList.toggle("active");
    };

    const subUl = document.createElement("ul");
    subUl.classList.add("submenu");

    subcategorias.forEach((sub) => {
      const subLi = document.createElement("li");
      subLi.textContent = sub;
      subLi.onclick = () => filtrarPorCategoria(sub);
      subUl.appendChild(subLi);
    });

    li.appendChild(toggle);
    li.appendChild(subUl);
    ul.appendChild(li);
  }

  contenedor.innerHTML = "";
  contenedor.appendChild(ul);
}

// -------------------- REDIRECCIÓN A productos.html --------------------
function filtrarPorCategoria(nombreCategoria) {
  window.location.href = `productos.html?categoria=${encodeURIComponent(
    nombreCategoria
  )}`;
}

// -------------------- RENDER DE PRODUCTOS EN index.html --------------------
document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("catalogo");

  if (document.getElementById("contenedor-categorias")) {
    mostrarCategorias();
  }

  // Mostrar todos los productos si estás en index.html
  if (contenedor && !window.location.search.includes("categoria")) {
    productos.forEach((producto) => {
      const item = document.createElement("div");
      item.classList.add("producto");
      item.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}" width="150" />
        <h3>${producto.nombre}</h3>
        <p>S/ ${producto.precio.toFixed(2)}</p>
        <button onclick="agregarAlCarrito(${
          producto.id
        })">Agregar al carrito</button>
      `;
      contenedor.appendChild(item);
    });
  }
});
