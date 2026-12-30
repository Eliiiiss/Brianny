# Para ti — rincón de regalos

Un espacio cálido, bonito y fácil de usar pensado **para celular** (en PC se ve como una columna centrada tipo app móvil). Reúne cartas, juegos, detalles y recuerdos en páginas reales, para que tu novia solo abra **un enlace** y navegue todo con botones claros, sin ver código, rutas ni nombres de archivos.

> Nota para ti (quien programa): el nombre visible para ella es **"Para ti"**. Los nombres de carpetas y archivos (`cartas/carta_01.html`, etc.) se mantienen internamente para no romper enlaces, pero **no se muestran en pantalla**.

> **Modo plantilla (textos en Lorem ipsum):** las descripciones de tarjetas, intros de cada sección, subtítulos, frases del pie y las preguntas/opciones/mensajes de la trivia están reemplazados por **Lorem ipsum** para que los edites a tu gusto. Se conservaron intactos los nombres de menú (`Cartas`, `Juegos`, `Detalles`, `Recuerdos`), los títulos de cada tarjeta, los botones (`Volver`, `Inicio`, `Empezar a jugar`, `Siguiente`, etc.) y los contadores. Tu copia de seguridad con todos los textos románticos originales está guardada aparte en la carpeta **`../Brianny_backup`** (junto a esta carpeta, fuera del repo para que no se suba a GitHub).

## Estructura

```text
.
├── index.html                  # Portada / menú principal ("Para ti")
├── style.css                   # Estilos compartidos mobile-first (paleta plum)
├── os.js                       # Reloj HH:MM de la barra inferior (solo lo usa la interfaz)
├── README.md                   # Esta guía para ti
├── cartas/
│   ├── index.html              # Menú de Cartas
│   ├── carta_01.html           # Se muestra como "Una carta para ti"
│   ├── razones.html            # Se muestra como "Por qué te amo"
│   └── feliz_mes.html          # Se muestra como "Feliz mes"
├── juegos/
│   ├── index.html              # Menú de Juegos
│   ├── snake_love.html         # Se muestra como "Snake love"
│   └── trivia/
│       ├── index.html          # "Trivia de nosotros"
│       ├── style.css           # Estilos propios de la trivia
│       └── game.js             # Preguntas y lógica de la trivia
├── detalles/
│   ├── index.html              # Menú de Detalles
│   ├── flores.html             # Se muestra como "Flores para ti"
│   └── cupones.html            # Se muestra como "Cupones para ti"
└── recuerdos/
    ├── index.html              # Menú de Recuerdos
    ├── galeria.html            # Se muestra como "Galería de fotos"
    ├── linea_tiempo.html       # Se muestra como "Nuestra historia"
    └── img/
        └── .gitkeep            # Sube aquí tus fotos
```

## Probar en tu computadora

Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000` y usa el modo responsive del navegador (F12 → modo dispositivo móvil) para verlo tal como lo verá ella en su celular.

## Cómo agregar tus regalos reales

1. **Reemplazar una página lista para editar:**
   - Abre el archivo que quieras llenar (por ejemplo `cartas/carta_01.html`) y reemplázalo por tu regalo HTML/CSS/JS.
   - Como ella no sabe de programación, evita mostrar nombres de archivos, rutas o palabras técnicas dentro de la página.
   - Conserva un botón o enlace para volver al menú de su carpeta usando rutas relativas:
     - Botón a su menú (ej. Cartas): `href="./index.html"`
     - Botón al inicio (`Para ti`): `href="../index.html"` (o `../../index.html` dentro de `juegos/trivia/`).
2. **Cambiar los títulos que ella ve:**
   - Los títulos visibles están en `<h1>`, en `.item-name` de las tarjetas y en el `<title>` de cada página. Puedes personalizarlos (por ejemplo con su nombre o apodos de ustedes) sin cambiar los nombres de archivo.
3. **Agregar un regalo nuevo:**
   - Crea el archivo en minúsculas, sin espacios ni tildes (ej.: `mi_cancion.html`) dentro de su carpeta.
   - En el `index.html` de esa carpeta, copia un bloque `<a class="os-item" href="...">...</a>`, cambia su `href`, su ícono, título (`item-name`) y descripción (`item-desc`).
   - Actualiza el contador visible (`<span class="counter">N cartas</span>`, `N juegos`, etc.).
4. **Fotos:** sube tus imágenes a `recuerdos/img/` (nombres en minúsculas, ej. `foto_01.jpg`). Desde `recuerdos/galeria.html` se llaman así: `img/foto_01.jpg`.
5. **Preguntas de la trivia:** abre `juegos/trivia/game.js` y edita el arreglo `QUESTIONS` (ahora tiene 5 preguntas y opciones en Lorem ipsum) cambiando `question` por la pregunta, `options` por las 4 opciones y `answer` por el índice de la opción correcta (`0` = primera opción, `1` = segunda, `2` = tercera, `3` = cuarta). En ese mismo archivo, más abajo, están los textos de `feedbackEl.textContent` (acierto/fallo) y de `resultTitleEl` / `resultTextEl` (resultado final) por si también quieres personalizarlos.

## Rutas (importante para GitHub Pages)

Todo está hecho con rutas **relativas** para que funcione en `https://TU_USUARIO.github.io/NOMBRE-DEL-REPO/` sin fallar. Nunca empieces un `href` o `src` con `/`:

| Ubicación | Estilos | Ir al inicio | Ir al menú de su carpeta |
| --- | --- | --- | --- |
| Raíz (`index.html`) | `style.css` | `index.html` | — |
| 1 nivel (`cartas/...`) | `../style.css` | `../index.html` | `./index.html` |
| 2 niveles (`juegos/trivia/...`) | `../../style.css` | `../../index.html` | `../index.html` |

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la raíz de un repositorio en la rama `main`:

   ```bash
   git init
   git add .
   git commit -m "Crear rincón de regalos Para ti"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```

2. En GitHub entra a **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**.
4. En **Branch** elige `main` y **`/ (root)`**, luego **Save**.
5. En 1–2 minutos estará disponible en `https://TU_USUARIO.github.io/TU_REPO/`.

**Para compartírselo:** mándale únicamente ese enlace (puedes acortarlo con un servicio confiable o usar un dominio bonito en **Settings → Pages → Custom domain**). Ella solo verá "Para ti" y los botones de Cartas, Juegos, Detalles y Recuerdos.

## Repositorio y web publicados

- Repositorio: `https://github.com/Eliiiiss/Brianny`
- Web en vivo (GitHub Pages): `https://eliiiiss.github.io/Brianny/` (GitHub Pages no distingue mayúsculas en el dominio)

Para subir cada actualización (desde esta carpeta, como tu usuario `eli`):

```bash
git add .
git commit -m "Describe brevemente tu cambio"
git push
```

Al hacer `git push` en `main`, el workflow `.github/workflows/pages.yml` publica automáticamente en GitHub Pages en unos 1–2 minutos (fuente: **GitHub Actions**, sin Jekyll). Puedes ver el progreso en la pestaña **Actions** del repo.
