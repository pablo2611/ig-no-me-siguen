![No me siguen: extensión para Chrome y Edge](docs/banner.png)

# IG · No me siguen

**Español** · [English](README.en.md)

![Versión 3.0.0](https://img.shields.io/badge/versi%C3%B3n-3.0.0-ff6f5b) ![Manifest V3](https://img.shields.io/badge/Manifest-V3-1d1a21) ![Chrome y Edge](https://img.shields.io/badge/Chrome%20%C2%B7%20Edge-117%2B-1d1a21) ![Sin dependencias](https://img.shields.io/badge/dependencias-0-12734c)

Descubre qué cuentas de Instagram sigues y no te siguen de vuelta. Sube la exportación oficial de tus datos y la comparación se hace en tu equipo, o analiza en vivo la cuenta abierta en el navegador.

## Dos formas de analizar

| | Con tu exportación (recomendada) | En vivo |
|---|---|---|
| **Qué necesitas** | El ZIP que te entrega Instagram | Una sesión abierta en el navegador |
| **Consultas a Instagram** | Ninguna, salvo que pidas las fotos | Sí, a interfaces internas |
| **Riesgo de límites** | No, salvo que pidas las fotos | Sí |
| **Datos** | Del día de la exportación | Del momento |
| **Quién dejó de seguirte** | Sí, al comparar dos exportaciones | No |
| **Dejar de seguir desde aquí** | No, abre cada perfil | Sí, con pausas y un máximo diario |

![Resultados del análisis con datos de ejemplo](docs/analisis-local.png)

## Qué incluye

- **ZIP directo:** arrástralo sin descomprimir. También acepta los JSON sueltos.
- **Quién dejó de seguirte:** guarda un análisis y compáralo con el siguiente.
- **Grupos claros:** no te siguen, mutuos, solo te siguen y cuentas eliminadas.
- **Cuentas conservadas:** marca con la estrella las que quieras seguir igualmente. El modo automático las omite.
- **Fotos de perfil:** miniaturas en las listas y vista grande en la mejor calidad que entregue Instagram. La HD se pide solo al abrir cada cuenta.
- **Búsqueda y orden:** por nombre y, con la exportación, por la fecha en que empezaste a seguir.
- **Exportación:** informe HTML con buscador, CSV para hojas de cálculo, TXT o copiar usuarios.
- **Freno de seguridad:** máximo de 12 cuentas en 24 horas y pausa de 48 horas si Instagram muestra un aviso.
- **Errores con salida:** cada fallo explica qué pasó y ofrece el siguiente paso. Los cortes breves de red se reintentan solos.
- **Español e inglés**, con tema claro, oscuro o automático.

## Instalación

1. Pulsa **Code → Download ZIP** y descomprímelo en una carpeta que vayas a conservar.
2. Abre `chrome://extensions` o `edge://extensions` y activa **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige la carpeta que contiene `manifest.json`.

¿Necesitas más detalle? Sigue la [guía paso a paso](docs/instalacion.es.md).

## Privacidad

- La extensión no tiene servidor propio ni envía tus listas a terceros.
- El análisis en vivo se borra al cerrar el navegador. El análisis para comparar se guarda solo si lo pides, y puedes borrarlo.
- «Reportar un problema» abre una issue de GitHub sin nombres de usuario ni listas.

## Antes de usar el modo en vivo

Usa interfaces internas de Instagram, que pueden cambiar o imponer límites, y la automatización puede ir contra sus condiciones de uso. Ninguna pausa garantiza que evites una restricción. Esta versión se probó con respuestas simuladas, no con una cuenta real; consulta el [caso real observado](docs/caso-real.es.md).

## Desarrollo

No hay compilación ni dependencias. Edita los archivos, recarga la extensión y ejecuta las pruebas con Node 20 o posterior:

```sh
npm test
```

| Archivo | Función |
|---|---|
| `popup.*` | Ventana de la extensión |
| `background.js` | Análisis en vivo, pausas y exportación |
| `local.*`, `local-core.js`, `zip.js` | Análisis de la exportación |
| `report.js` | Informes HTML, CSV y TXT |
| `i18n.js`, `theme.css` | Textos, ajustes y estilos comunes |

Más información en [Funcionamiento y resolución de problemas](docs/funcionamiento.es.md). No subas exportaciones, cookies ni capturas con datos de cuentas.

---

Proyecto independiente, sin afiliación con Instagram ni Meta. Las capturas usan cuentas ficticias.
