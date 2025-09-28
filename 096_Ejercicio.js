/* 96. Manipulador de Archivos:*/
// Simula operaciones básicas con archivos.

// Simulador de "archivos" usando un objeto
let archivos = {};

// Función para crear archivo
function crearArchivo(nombre, contenido) {
    if (archivos[nombre]) {
        console.log(` El archivo "${nombre}" ya existe.`);
    } else {
        archivos[nombre] = contenido;
        console.log(` Archivo "${nombre}" creado.`);
    }
}

// Función para leer archivo
function leerArchivo(nombre) {
    if (archivos[nombre]) {
        console.log(` Contenido de "${nombre}": ${archivos[nombre]}`);
    } else {
        console.log(` El archivo "${nombre}" no existe.`);
    }
}

// Función para actualizar archivo
function actualizarArchivo(nombre, nuevoContenido) {
    if (archivos[nombre]) {
        archivos[nombre] = nuevoContenido;
        console.log(` Archivo "${nombre}" actualizado.`);
    } else {
        console.log(` No se puede actualizar, "${nombre}" no existe.`);
    }
}

// Función para eliminar archivo
function eliminarArchivo(nombre) {
    if (archivos[nombre]) {
        delete archivos[nombre];
        console.log(` Archivo "${nombre}" eliminado.`);
    } else {
        console.log(` No se puede eliminar, "${nombre}" no existe.`);
    }
}

// ---------------------
// Ejemplo de uso
// ---------------------
crearArchivo("notas.txt", "Aprendiendo JavaScript!");
leerArchivo("notas.txt");
actualizarArchivo("notas.txt", "Estoy mejorando con los algoritmos.");
leerArchivo("notas.txt");
eliminarArchivo("notas.txt");
leerArchivo("notas.txt");
