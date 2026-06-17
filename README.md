# Landing page publicitaria — UMB Temascalcingo

Landing page institucional y juvenil para la **Universidad Mexiquense del Bicentenario,
Unidad de Estudios Superiores Temascalcingo**. Hecha con **HTML, CSS y JavaScript puro**
(sin frameworks), enfoque KISS y diseño responsivo.

## Estructura de carpetas

```
umb-temascalcingo/
├── index.html        # Estructura de la página
├── styles.css        # Todos los estilos (variables de color al inicio)
├── script.js         # Slider, menú, scroll-reveal, lightbox y formulario
├── img/              # Fotos y posters de los videos
│   ├── portada-umb.jpg            (hero)
│   ├── fachada.jpg
│   ├── patio-central.jpg
│   ├── pasillo.jpg
│   ├── futbol.jpg
│   ├── voleibol.jpg
│   ├── charla-alumnos.jpg
│   └── poster-*.jpg               (imagen de portada de cada video)
└── videos/           # Videos por carrera + recorrido
    ├── recorrido-plantel.mp4
    ├── entrevista-informatica.mp4
    ├── entrevista-administracion.mp4
    ├── entrevista-logistica.mp4
    └── entrevista-psicologia.mp4
```

## ¿Qué puedo cambiar fácilmente?

| Quiero cambiar... | Dónde |
|---|---|
| Los **colores** | Variables `:root` al inicio de `styles.css` |
| La **foto del hero** | `img/portada-umb.jpg` (o la regla `.hero-bg` en el CSS) |
| Las **fotos del slider/galería** | Reemplaza los archivos en `/img` o edita los `<img>` en `index.html` |
| Los **videos** | Reemplaza los `.mp4` en `/videos` (mismo nombre) o el `src` |
| Los **nombres de carreras** | Sección `#oferta` y tarjetas de video en `index.html` |
| Los **testimonios** | Sección `#entrevistas` en `index.html` |
| **Teléfono, correo, WhatsApp** | Sección `#contacto` y el `.whatsapp-float` (busca `520000000000`) |

> Cada bloque editable está marcado con comentarios en el código.

## Ver la página
Abre `index.html` en el navegador. Para que los videos carguen bien en algunos
navegadores conviene servirla localmente:

```bash
python3 -m http.server 8080
# luego abre http://localhost:8080
```

## Nota sobre los videos
Los videos incluidos son los originales sin editar (solo de referencia).
Puedes reemplazarlos por las versiones editadas manteniendo el mismo nombre de archivo.

---
© 2026 UMB Temascalcingo. Página escolar publicitaria.
