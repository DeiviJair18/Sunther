# SUNTHER - Moda Sostenible y Consciente

Landing Page moderna, profesional y responsive para **SUNTHER**, una marca de moda sostenible enfocada en prendas y accesorios elaborados con materiales naturales como algodón y lana, promoviendo el cuidado del medio ambiente y el consumo responsable.

## Características de la Web
- **Diseño Elegante y Minimalista**: Inspirado en la estética editorial de marcas de moda de alta gama (Zara, Sezane).
- **Arquitectura Modular**: Las secciones de la página se encuentran divididas en archivos independientes en la carpeta `sections/` y se cargan dinámicamente mediante JavaScript asíncrono (`fetch`).
- **Interactividad Premium**: Animaciones suaves al hacer scroll y contadores de estadísticas automatizados con `Intersection Observer`.
- **Galería con Zoom**: Visualización de prendas en pantalla completa mediante ventanas modales nativas de Bootstrap 5.
- **Formulario de Contacto Activo**: Simulación de envío con validación y notificaciones de éxito.

## Estructura del Proyecto
```
SUNTHER_web/
├── css/
│   └── style.css          # Estilos personalizados, paleta de colores y variables
├── js/
│   └── script.js          # Carga asíncrona de módulos e interactividad JS
├── sections/              # Componentes HTML individuales
│   ├── navbar.html
│   ├── hero.html
│   ├── nosotros.html
│   ├── productos.html
│   ├── gallery.html
│   ├── sustainability.html
│   ├── stats.html
│   ├── testimonios.html
│   ├── contacto.html
│   ├── footer.html
│   └── modal.html
├── SUNTHER/               # Carpeta con imágenes locales de los productos
├── README.md              # Documentación del proyecto
└── index.html             # Esqueleto HTML principal
```

## Tecnologías Utilizadas
- **HTML5**
- **CSS3** (Variables y Grid)
- **JavaScript ES6+** (Intersection Observer, Fetch API)
- **Bootstrap 5.3.3** (Soporte Responsive)
- **Bootstrap Icons** (Iconografía)

## Cómo Ejecutar Localmente
Dado que el proyecto utiliza la carga dinámica mediante `fetch()`, requiere ser ejecutado desde un servidor web local para evitar errores de seguridad CORS en el navegador.

Puedes servir el proyecto fácilmente utilizando:
1. **VS Code Live Server**: Instala la extensión e inicia el servidor.
2. **Node.js**:
   ```bash
   npx http-server -p 8000
   ```
   Luego abre `http://localhost:8000` en tu navegador.
