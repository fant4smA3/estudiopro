# Práctica de Examen

Página independiente para practicar el examen de promoción: sesiones de estudio con cronómetro,
exámenes por capítulo, repaso de errores, simulacro general de los viernes e historial de evaluaciones.

Incluye plan de estudio con fecha de examen, tarjetas con repaso espaciado, mapa del temario,
etiquetas (p. ej. «Pregunta 2026») con selección inteligente, nivel de confianza por respuesta,
exportar a Excel, modo oscuro y uso sin internet instalándola como app.

Es un solo archivo (`index.html`) sin dependencias de compilación. Vite lo copia tal cual a `dist/`,
así que queda publicado en `https://fant4sma3.github.io/estudiopro/practica-examen/`.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La aplicación completa |
| `demo.json` | Banco de demostración del temario Cap. 1/o. I.C.I. 2026 (101 capítulos). Se carga solo la primera vez si el banco está vacío |
| `Plantilla_preguntas_por_materia.xlsx` | Plantilla para cargar preguntas: una hoja por materia con los capítulos en lista desplegable. Columna opcional `Etiquetas` (separadas por coma) |
| `manifest.webmanifest`, `icon-*.png` | Datos para instalarla como app en el celular o la PC |
| `sw.js` | Service worker propio: guarda la página, íconos y librerías para abrirla sin internet. No toca los datos |

## Dónde se guardan los datos

- **Sin sincronizar (predeterminado):** en el navegador (IndexedDB). Cada navegador y dispositivo
  tiene sus propios datos. Copia de seguridad en **Organizar banco → Respaldo** (archivo `.json`).
- **Sincronizado con Firebase:** **Organizar banco → Sincronizar**, inicias sesión con Google y
  los datos quedan en Firestore bajo `data/users/{uid}/…`, con caché local para usarla sin internet.
  Cada documento guarda el contenido en un campo `j` (JSON) y la hora en `t`.

### Configurar Firebase

1. Crea un proyecto en <https://console.firebase.google.com> y registra una app web.
2. **Authentication → Método de acceso:** activa **Google**.
3. **Authentication → Configuración → Dominios autorizados:** agrega `fant4sma3.github.io`.
4. **Firestore Database:** créala (modo producción) y pega estas reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /data/users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

5. Pega la configuración del SDK en la app (**Sincronizar**) o guárdala como
   `public/practica-examen/firebase-config.json` para que todos tus dispositivos la tomen solos:

```json
{ "apiKey": "…", "authDomain": "…firebaseapp.com", "projectId": "…", "appId": "…" }
```

La configuración web de Firebase no es secreta; lo que protege los datos son las reglas.

La misma página funciona dentro de claude.ai; allí guarda en el almacenamiento del artifact.

## Probar en tu PC

Cualquier servidor estático sirve, por ejemplo:

```bash
cd public/practica-examen
python3 -m http.server 8000   # abre http://localhost:8000
```
