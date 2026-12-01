# Práctica de Examen

Página independiente para practicar el examen de promoción: sesiones de estudio con cronómetro,
exámenes por capítulo, repaso de errores, simulacro general de los viernes e historial de evaluaciones.

Es un solo archivo (`index.html`) sin dependencias de compilación. Vite lo copia tal cual a `dist/`,
así que queda publicado en `https://fant4sma3.github.io/estudiopro/practica-examen/`.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La aplicación completa |
| `demo.json` | Banco de demostración del temario Cap. 1/o. I.C.I. 2026 (101 capítulos). Se carga solo la primera vez si el banco está vacío |
| `Plantilla_preguntas_por_materia.xlsx` | Plantilla para cargar preguntas: una hoja por materia con los capítulos en lista desplegable |

## Dónde se guardan los datos

En el navegador (IndexedDB). Cada navegador y dispositivo tiene sus propios datos.
Para pasarlos a otro dispositivo o tener copia de seguridad: **Organizar banco → Respaldo**
(descargar y restaurar un archivo `.json`).

La misma página funciona dentro de claude.ai; allí guarda en el almacenamiento del artifact.

## Probar en tu PC

Cualquier servidor estático sirve, por ejemplo:

```bash
cd public/practica-examen
python3 -m http.server 8000   # abre http://localhost:8000
```
