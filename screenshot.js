const puppeteer = require('puppeteer');
const path = require('path');
const os = require('os'); // Librería nativa para detectar rutas del sistema operativo

(async () => {
  // 1. Lanzar el navegador invisible
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // 2. CONFIGURACIÓN DE ALTA RESOLUCIÓN (Formato gigante y ultra nítido)
  // deviceScaleFactor: 2 duplica los píxeles (Efecto Retina/4K) para que no se pixele al alejar la vista
  await page.setViewport({
    width: 3840,
    height: 2160,
    deviceScaleFactor: 2 
  });

  // 3. Localizar tu archivo HTML de la Timeline
  const rutaArchivo = path.resolve(__dirname, 'index.html'); 
  
  console.log("Cargando tu Timeline en el motor de renderizado...");
  await page.goto(`file://${rutaArchivo}`, { waitUntil: 'networkidle0' });

  // 4. Seleccionar el contenedor de las tareas para capturarlo entero sin menús externos
  const selectorTablero = '#workspace-render-target';
  const elemento = await page.$(selectorTablero);

  if (elemento) {
    // 5. DETECTAR LA CARPETA DE DESCARGAS DE WINDOWS DINÁMICAMENTE
    // os.homedir() devuelve "C:\Users\TuUsuario", y le añadimos "Downloads"
    const carpetaDescargas = path.join(os.homedir(), 'Downloads');
    const nombreArchivo = `timeline_alta_resolucion_${Date.now()}.png`;
    const rutaFinalDescarga = path.join(carpetaDescargas, nombreArchivo);

    console.log("Generando renderizado de alta definición...");
    
    // 6. Tomar la captura y guardarla directamente en Descargas
    await elemento.screenshot({
      path: rutaFinalDescarga,
      omitBackground: true // Mantiene el fondo limpio/transparente si corresponde
    });

    console.log(`\n¡Hecho con éxito! 🚀`);
    console.log(`Tu imagen se ha guardado en: ${rutaFinalDescarga}`);
  } else {
    console.log("Error: No se encontró el contenedor '#workspace-render-target' en tu HTML.");
  }

  // 7. Cerrar el navegador invisible
  await browser.close();
})();