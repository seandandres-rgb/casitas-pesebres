// --- Contador de Piezas Creadas (Interactividad) ---
function iniciarContador(objetivo, duracion) {
    let contadorElemento = document.getElementById('contador-piezas');
    if (!contadorElemento) return;

    let inicio = 0;
    let incremento = objetivo / (duracion / 50); 
    let actual = inicio;

    let temporizador = setInterval(function() {
        actual += incremento;
        if (actual >= objetivo) {
            clearInterval(temporizador);
            actual = objetivo;
        }
        contadorElemento.textContent = Math.floor(actual).toLocaleString('es-CO'); 
    }, 50);
}

// Inicia el contador cuando la página carga (Simularemos 250 piezas)
window.onload = function() {
    iniciarContador(250, 2000); 
};

// --- Función para Mostrar Detalles del Producto (Las 4 colecciones) ---
function mostrarDetalle(tamaño) {
    let mensaje = "";
    switch (tamaño) {
        case 'mini':
            mensaje = "Modelo 'Estrella' (Mini): Medidas aproximadas 15x10cm. Ideal para escritorios y ventanas.";
            break;
        case 'mediano':
            mensaje = "Modelo 'Belén' (Mediano): Medidas aproximadas 30x20cm. Perfecto para la mesa de centro.";
            break;
        case 'grande': 
            mensaje = "Modelo 'Jerusalén' (Grande): Medidas aproximadas 50x35cm. La pieza central para el pesebre familiar. Incluye luz LED.";
            break;
        case 'deluxe': 
            mensaje = "Modelo 'Epifanía' (Deluxe): Medidas aproximadas 70x50cm. Diseño exclusivo con múltiples niveles y acabados de lujo.";
            break;
        default:
            mensaje = "Detalles no disponibles. Contacte para más información.";
    }
    
    // Alerta interactiva simple
    alert("DETALLES DEL PRODUCTO:\n\n" + mensaje + "\n\n¡Escríbanos para hacer su pedido!");
}


// --- Lógica del Formulario de Pedido ---

document.getElementById('formulario-pedido').addEventListener('submit', function(e) {
    e.preventDefault(); 

    // 1. Capturar los datos del formulario
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const pedido = document.getElementById('pedido').value;
    const mensajeEnvio = document.getElementById('mensaje-envio');

    // 2. Crear el cuerpo del correo (codificado para URL)
    const asunto = encodeURIComponent(`Pedido de Casita de Pesebre de ${nombre}`);
    const cuerpo = encodeURIComponent(
        `Hola, estoy interesado(a) en sus casitas artesanales.\n\n` +
        `Detalles de mi pedido:\n${pedido}\n\n` +
        `Mis datos de contacto son:\n` +
        `Nombre: ${nombre}\n` +
        `Email: ${email}\n\n` +
        `Por favor, envíenme la cotización y los detalles de pago.`
    );

    // 3. Dirección de correo electrónico de destino (¡ACCIÓN REQUERIDA!)
    const correoDestino = "seandandres@gmail.com"; // <--- ¡DEBE CAMBIAR ESTA LÍNEA CON SU EMAIL!

    // 4. Crear el enlace mailto: que abre el programa de correo
    const mailtoLink = `mailto:${correoDestino}?subject=${asunto}&body=${cuerpo}`;

    // 5. Abrir el cliente de correo
    window.location.href = mailtoLink;

    // 6. Mostrar un mensaje de éxito en la página
    mensajeEnvio.textContent = "¡Gracias! Su programa de correo se abrirá para confirmar el envío.";

    this.reset();
});