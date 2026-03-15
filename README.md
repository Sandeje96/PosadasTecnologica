# PosadasTecnologica — Landing Page Premium

Landing page profesional en modo oscuro para PosadasTecnologica, venta de insumos electrónicos para empresas y particulares en toda Argentina.

## 📁 Estructura del Proyecto

```
PosadasTecnologica/
├── index.html       # Estructura completa de la web
├── styles.css       # Sistema de diseño, animaciones, responsive
├── script.js        # Interacciones, partículas, flip cards, contadores
├── README.md        # Este archivo
└── images/
    ├── logo.png         # Logo principal (navbar + footer)
    ├── hero_visual.png  # Visual animado del Hero
    ├── service_1.png    # Smartphones
    ├── service_2.png    # Impresoras
    ├── service_3.png    # Tablets
    └── service_4.png    # Laptops & PCs
```

## 🎨 Paleta de Colores

| Rol | Color | HEX |
|-----|-------|-----|
| Fondo primario | Azul extra oscuro | `#000D1A` |
| Fondo secundario | Azul oscuro | `#0D1B2A` |
| Acento principal | Cyan | `#00B4D8` |
| Texto primario | Blanco | `#FFFFFF` |
| Texto secundario | Gris claro | `#E2EAF0` |

## ✨ Características

- ✅ **Modo oscuro** (Dark Luxury) con glassmorphism
- ✅ **Flip Cards** interactivas con imágenes reales (hover en desktop, tap en mobile)
- ✅ **Sistema de partículas** (50 partículas animadas)
- ✅ **Navbar sticky** con blur al scrollear
- ✅ **Scroll reveal** con efecto stagger por sección
- ✅ **Contadores animados** (estadísticas)
- ✅ **Cursor glow** sutil en desktop
- ✅ **Menú hamburguesa** para mobile
- ✅ **Formulario de contacto** con toast de confirmación
- ✅ **100% responsive** (Mobile → Desktop XL)

## 🚀 Cómo usar

1. Abrir `index.html` directamente en el navegador.
2. No requiere servidor ni dependencias externas (solo Google Fonts vía CDN).

## ✏️ Personalización

### Cambiar datos de contacto
En `index.html`, buscar y reemplazar:
- `+54 9 376 4XX-XXXX` → Tu número de WhatsApp
- `ventas@posadastecnologica.com` → Tu email real
- El link de WhatsApp: `https://wa.me/5493764000000` → tu número (sin espacios ni +)

### Cambiar el color de acento
En `styles.css`, modificar la variable `--primary-500` y sus variantes:
```css
--primary-500: #00B4D8; /* tu nuevo color */
--primary-rgb: 0, 180, 216; /* equivalente en RGB separado por comas */
```

### Agregar imágenes pendientes
Guardá en la carpeta `images/`:
- `service_5.png` — Accesorios
- `service_6.png` — Envíos Express

Y en `index.html`, reemplazá los `service-card-front--icon` por:
```html
<img src="images/service_5.png" alt="Accesorios" class="service-image">
```

## 📦 Dependencias

- **Google Fonts**: Plus Jakarta Sans, Inter, JetBrains Mono (CDN)
- **Sin frameworks**: Vanilla HTML + CSS + JS

---

© 2026 PosadasTecnologica · Posadas, Misiones, Argentina
