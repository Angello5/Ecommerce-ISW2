document
  .getElementById("form-registro")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();

    // Obtener usuarios existentes
    const usuarios =
      JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];

    // Verificar si el correo ya existe
    const correoRepetido = usuarios.some((u) => u.correo === correo);
    if (correoRepetido) {
      alert("Este correo ya está registrado.");
      return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = { nombre, apellido, correo, contrasena };
    usuarios.push(nuevoUsuario);

    // Guardar en localStorage
    localStorage.setItem("usuariosRegistrados", JSON.stringify(usuarios));

    alert("Registro exitoso. Ahora puedes iniciar sesión.");
    window.location.href = "login.html";
  });
