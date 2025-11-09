const lista = document.getElementById("lista-carrito");
const totalContenedor = document.getElementById("total-carrito");

// Mostrar carrito y calcular total
function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.imagen}" alt="${
      item.nombre
    }" width="80" style="vertical-align: middle;" />
      <strong>${item.nombre}</strong> - S/ ${item.precio.toFixed(2)} x ${
      item.cantidad
    }
      = <strong>S/ ${subtotal.toFixed(2)}</strong>
      <button onclick="eliminarProducto(${index})">❌</button>
    `;
    lista.appendChild(li);
  });

  // Sumar delivery si está seleccionado
  const tipoEntrega = document.querySelector('input[name="entrega"]:checked');
  if (tipoEntrega && tipoEntrega.value === "delivery") {
    total += 15;
  }

  totalContenedor.innerHTML = `<h3>Total: S/ ${total.toFixed(2)}</h3>`;
}

// Eliminar una unidad de producto
function eliminarProducto(index) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  if (carrito[index].cantidad > 1) {
    carrito[index].cantidad--;
  } else {
    carrito.splice(index, 1);
  }
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

// Vaciar todo el carrito
function vaciarCarrito() {
  if (confirm("¿Seguro que deseas vaciar el carrito?")) {
    localStorage.removeItem("carrito");
    mostrarCarrito();
  }
}

// Finalizar compra con Stripe
async function finalizarCompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const tipoEntrega = document.querySelector(
    'input[name="entrega"]:checked'
  ).value;

  if (tipoEntrega === "delivery") {
    const direccion = document.getElementById("direccion").value.trim();
    if (direccion === "") {
      alert("Por favor, ingresa tu dirección de entrega.");
      return;
    }

    carrito.push({
      id: "envio",
      nombre: `Delivery a domicilio - ${direccion}`,
      precio: 15.0,
      cantidad: 1,
      imagen: "img/iconos/delivery.png",
    });
  }

  try {
    const response = await fetch("http://localhost:3000/crear-pago", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: carrito }),
    });

    const data = await response.json();
    const stripe = Stripe(
      "pk_test_51QQ42bKd8955hsPR1QFGa3bCmz8fVSMMLQni4NNTOsLTaAUvVgCxTqL6r4osr23jtGO5hC1AyOpCK97eI8DhjbFO00rDEiaNX1"
    ); // ← reemplaza con tu clave pública
    stripe.redirectToCheckout({ sessionId: data.id });
  } catch (error) {
    alert("Error al procesar el pago.");
    console.error(error);
  }
}

// Detectar cambios en tipo de entrega y mostrar dirección si es delivery
const radiosEntrega = document.querySelectorAll('input[name="entrega"]');
const campoDireccion = document.getElementById("campo-direccion");

radiosEntrega.forEach((radio) => {
  radio.addEventListener("change", () => {
    mostrarCarrito();
    campoDireccion.style.display =
      radio.value === "delivery" ? "block" : "none";
  });
});

// Inicializar vista
mostrarCarrito();
