# Finanzas · versión web (GitHub Pages)

Esta carpeta es la app completa como página web. Solo contiene el programa: **tus datos nunca se suben aquí**, siguen en tu `finanzas.json` de iCloud Drive.

## Publicarla (una vez, unos 5 minutos)

1. En GitHub, crea un repositorio nuevo llamado `finanzas` en tu cuenta `mmunozdominguez`. Tiene que ser **público**: GitHub Pages gratis solo publica repos públicos, y aquí solo hay código.
2. En el repo: **Add file › Upload files** y arrastra *todo el contenido* de esta carpeta (incluido el archivo oculto `.nojekyll`; en el Finder, Cmd+Mayús+. muestra los ocultos). Pulsa **Commit changes**.
3. **Settings › Pages › Build and deployment**: Source = *Deploy from a branch*, Branch = `main` y carpeta `/ (root)`. Guarda.
4. En un minuto estará en **https://mmunozdominguez.github.io/finanzas/**

## Usarla

**Mac (Chrome o Edge)** – lee y guarda en iCloud como ahora:
- Abre la dirección, menú ⋮ › *Enviar, guardar y compartir* › **Instalar página como aplicación**.
- La primera vez pulsa **Abrir una existente…** y elige tu archivo en `iCloud Drive/Finanzas`. Si Chrome pregunta, «Permitir en cada visita».
- Vuelve a pegar las claves de cotizaciones en Patrimonio › Ajustes (se guardan por navegador).
- Histórico de Yahoo: necesita el conector local. Usa el lanzador `Finanzas.app` de la versión para Mac con el archivo `web.txt` (ver su LEEME): arranca el conector y abre esta web.

**iPhone y iPad (Safari)** – modo consulta:
- Abre la dirección, botón Compartir › **Añadir a pantalla de inicio**. Se abre a pantalla completa, como una app.
- Pulsa **Abrir finanzas.json** y elige tu archivo en Archivos › iCloud Drive › Finanzas (si tiene contraseña, te la pide). La app lo recuerda; para ver lo último, «Actualizar desde iCloud».
- Safari no deja a una web guardar en iCloud. Para **apuntar gastos o entradas de efectivo desde el móvil**, configura en Datos la *bandeja de GitHub* (repo privado aparte + token + contraseña; las instrucciones están en la propia app). Los apuntes viajan cifrados y el Mac los pasa a `finanzas.json` al abrirse. El resto de cambios se hacen en el Mac.
- **Cotizaciones en el móvil**: pon las claves gratuitas de Finnhub y Alpha Vantage en Patrimonio › Ajustes de cada bróker y pulsa «Actualizar cotizaciones». Se guardan en el móvil. El histórico diario de Yahoo lo descarga el Mac y llega con tu `finanzas.json`.

## Actualizar la app

Cuando te pase una versión nueva, sube los archivos de nuevo al repo (sustituyendo). La app instalada se actualiza sola la siguiente vez que la abras con conexión.
