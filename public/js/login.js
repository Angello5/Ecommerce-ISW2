document.getElementById("form-login").addEventListener("submit", function (e) {
  e.preventDefault();

  const correo = document.getElementById("correo").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();

  // Obtener la lista de usuarios registrados
  const usuarios =
    JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];

  // Buscar coincidencia
  const usuarioEncontrado = usuarios.find(
    (u) => u.correo === correo && u.contrasena === contrasena
  );

  if (usuarioEncontrado) {
    // Guardar sesión activa
    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));
    alert("¡Bienvenido, " + usuarioEncontrado.nombre + "!");
    window.location.href = "index.html";
  } else {
    alert("Correo o contraseña incorrectos.");
  }
});
