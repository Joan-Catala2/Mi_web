# Casa Joan — web personal de Joan Català Mateu

Web personal de **Joan Català Mateu** (1º DAM, IES Simarro) con estética retro de videojuego, pixel-art y efectos de neón. Presenta información sobre Joan, sus intereses, sus objetivos y sus proyectos mediante una experiencia interactiva y visual.

Publicada en GitHub Pages: <https://joan-catala2.github.io/Mi_web/>

## ✨ Características

- Portada arcade con accesos a las diferentes secciones.
- «Conóceme»: presentación personal, aficiones, datos y metas.
- Índice interactivo 3D para explorar los temas del diario.
- «El bar», una sección temática con ambientación propia.
- Herramientas y APIs: conversor de divisas, información de países, tiempo y hora en directo.
- Juegos arcade en Herramientas: Snake, Buscaminas y Comecocos.
- Formulario de contacto con envío real por [Web3Forms](https://www.web3forms.com/) (sin servidor).
- Modo claro y oscuro, diseño adaptable y animaciones.

## 🧰 Tecnologías

- HTML5: estructura y semántica.
- CSS3: diseño, colores, animaciones y adaptación a pantallas.
- JavaScript (vanilla): navegación, interacciones, juegos y herramientas.
- APIs externas (Web3Forms, divisas, países, tiempo) para datos actualizados.

## 📁 Estructura del proyecto

```
mi_web6/
├── index.html      → página principal (raíz del repo, lo que sirve GitHub Pages)
├── styles.css      → estilos, animaciones y diseño responsive
├── script.js       → navegación, herramientas, juegos y formulario
├── extras.js       → código adicional (módulos complementarios)
├── quiensoy.txt    → texto de presentación personal
├── .nojekyll       → desactiva Jekyll en GitHub Pages
└── README.md       → este archivo
```

Nota: `index.html` solo enlaza `styles.css` y `script.js`; `extras.js` es código auxiliar disponible. Las imágenes de `img/` aún no están publicadas: si añades fotos, crea la carpeta `img/` y actualiza las rutas.

## 🚀 Cómo ejecutar la web

1. Clona el repositorio: `git clone https://github.com/Joan-Catala2/Mi_web`
2. Abre `index.html` en el navegador, o usa un servidor local (p. ej. Live Server o `python3 -m http.server`).
3. Las funciones que dependen de APIs externas requieren conexión a Internet.

## 🕹️ Navegación y uso

Explora las secciones desde los accesos de la portada. En el índice 3D puedes usar sus controles, el ratón, las flechas del teclado o gestos táctiles. Los juegos incluyen sus propias instrucciones.

## 🎨 Identidad visual

Fondos oscuros, tonos azules, naranjas y dorados, bordes luminosos y detalles inspirados en los videojuegos clásicos: una identidad retro reconocible con una presentación clara y adaptable.
