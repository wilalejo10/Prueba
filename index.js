// Importar la librería Express
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para que la API pueda entender datos en formato JSON
app.use(express.json());

// Base de datos simulada en memoria (un arreglo de objetos)
const usuariosDB = [];

/**
 * 1. RUTA DE REGISTRO
 * Guarda un usuario y contraseña en nuestra base de datos simulada.
 */
app.post('/api/registro', (req, res) => {
    const { usuario, contrasena } = req.body;

    // Validación simple de que no lleguen campos vacíos
    if (!usuario || !contrasena) {
        return res.status(400).json({ error: "El usuario y la contraseña son obligatorios." });
    }

    // Verificar si el usuario ya existe
    const usuarioExiste = usuariosDB.find(u => u.usuario === usuario);
    if (usuarioExiste) {
        return res.status(400).json({ error: "El nombre de usuario ya está registrado." });
    }

    // Guardar el nuevo usuario
    usuariosDB.push({ usuario, contrasena });
    
    return res.status(201).json({ mensaje: "Usuario registrado con éxito." });
});

/**
 * 2. RUTA DE INICIO DE SESIÓN (LOGIN)
 * Valida si las credenciales coinciden con las registradas.
 */
app.post('/api/login', (req, res) => {
    const { usuario, contrasena } = req.body;

    // Buscar si el usuario existe en nuestra lista
    const usuarioEncontrado = usuariosDB.find(u => u.usuario === usuario);

    // Si el usuario existe y la contraseña coincide
    if (usuarioEncontrado && usuarioEncontrado.contrasena === contrasena) {
        return res.status(200).json({ mensaje: "Autenticación satisfactoria" });
    } else {
        // Si falla el usuario o la contraseña
        return res.status(401).json({ error: "Error en la autenticación" });
    }
});

// Iniciar el servidor en el puerto configurado
app.listen(PORT, () => {
    console.log(`Servidor de la API corriendo en http://localhost:${PORT}`);
});