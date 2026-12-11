# mariaj2004.github.io · Portafolio

Sitio personal de **María José Clavijo Rodríguez** con estética de **terminal Linux**,
enfocado en ciberseguridad, pentesting e IoT.

🌐 **En vivo:** https://mariaj2004.github.io

---

## 🧩 Contenido

- **Hero** tipo terminal con efecto *typing* de roles.
- **Sobre mí** con enfoque en ciberseguridad (redes, malware, fundamentos de pentesting).
- **Proyectos** ordenados por relevancia y con filtros por categoría.
- **Enfoque** de trabajo (incluye mirada de blue team).
- **Certificaciones** y **contacto**.

---

## 🗂️ Estructura

```
.
├── index.html        # Contenido del sitio
├── styles.css        # Tema terminal (verde/negro, scanlines, tipografía mono)
├── script.js         # Filtros, menú móvil, reveal y efecto typing
├── assets/
│   └── og-image.png  # Imagen para compartir en LinkedIn (1200×630)
└── .nojekyll         # Evita el procesado de Jekyll en GitHub Pages
```

Sin frameworks ni dependencias: HTML, CSS y JavaScript puro.

---

## ✏️ Cómo editar

- **Agregar un proyecto:** copia un `<article class="card" data-tags="...">` en
  `index.html` y ajusta título, descripción, etiquetas y enlace.
- **Categorías válidas** en `data-tags`: `seguridad`, `iot`, `software`, `juegos`.
- **Colores y tipografía:** variables CSS al inicio de `styles.css`.

### Paleta

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--bg` | `#04070a` | Fondo |
| `--green` | `#25f08a` | Acento principal / prompt |
| `--amber` | `#ffc65c` | Rutas y detalles |
| `--red` | `#ff5f56` | Errores |

---

## 🚀 Publicación

GitHub Pages sirve la rama `main` desde la raíz. Cada `push` republica el sitio
automáticamente en pocos minutos.

---

## 👩‍💻 Autora

**María José Clavijo Rodríguez**

- 🐙 GitHub: [@MariaJ2004](https://github.com/MariaJ2004)
- 💼 LinkedIn: [María José Clavijo Rodríguez](https://www.linkedin.com/in/maria-jos%C3%A9-clavijo-rodriguez)
