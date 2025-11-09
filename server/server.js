const express = require("express");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");
const stripe = require("stripe");

// Cargar variables de entorno desde .env
dotenv.config();

// Inicializar Express
const app = express();
const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

// Middlewares
app.use(cors());
app.use(express.json());

// Servir archivos estáticos desde /public
const publicPath = path.resolve(__dirname, "../public");
app.use(express.static(publicPath));

// Redirigir "/" a index.html
app.get("/", (req, res) => {
  res.sendFile("index.html", { root: publicPath });
});

// Endpoint para crear sesión de pago con Stripe
app.post("/crear-pago", async (req, res) => {
  const { items } = req.body;

  const line_items = items.map((item) => ({
    price_data: {
      currency: "pen",
      product_data: {
        name: item.nombre,
        images: [item.imagen],
      },
      unit_amount: Math.round(item.precio * 100), // S/ -> céntimos
    },
    quantity: item.cantidad,
  }));

  try {
    const session = await stripeClient.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: "http://localhost:3000/gracias.html",
      cancel_url: "http://localhost:3000/carrito.html",
    });

    res.json({ id: session.id });
  } catch (error) {
    res.status(500).json({ error: "Error creando la sesión de pago" });
  }
});

// Iniciar el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Servidor corriendo en: http://localhost:${PORT}`);
});
