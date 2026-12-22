# Formularios → Google Sheets

La lista de espera de las landings y los formularios de contacto guardan cada envío como una fila
en una hoja privada de Google Sheets. Todas las apps usan la misma hoja; la columna **App** las separa.
Cada mensaje de contacto avisa además por correo a `NOTIFY_EMAIL` (en `Code.gs`); al responder ese
correo, le respondes a quien escribió.

## Conectar

1. Abre la hoja y entra a **Extensiones > Apps Script**.
2. Borra lo que haya, pega [`Code.gs`](Code.gs) y guarda. Elige `probarAviso` arriba, pulsa
   **Ejecutar** y autoriza los permisos: debe llegar un correo de prueba.
3. **Implementar > Nueva implementación > Aplicación web**, con **Ejecutar como: Yo** y
   **Quién tiene acceso: Cualquier usuario**. Autoriza el permiso que pide Google.
4. Copia la URL que termina en `/exec`. Trátala como una clave: quien la tenga puede agregar filas
   (no leerlas). No la subas al repo.
5. En Vercel, para **Production**, define `FORMS_PROVIDER=webhook` y `FORMS_WEBHOOK_URL=<la URL>` y
   vuelve a desplegar: las landings son estáticas y leen esas variables al compilar.
6. Envía un registro de prueba y confirma que aparece la fila. Luego bórrala.

Si cambias `Code.gs`, usa **Administrar implementaciones > Editar > Nueva versión**; así la URL no cambia.
Si el cambio usa un permiso nuevo, autorízalo antes ejecutando `probarAviso`: sin él, fallan todos los formularios.

## Al lanzar una app

Filtra la hoja por la app, separa por idioma y envía la invitación desde un servicio de correo con
enlace de baja. Antes, agrega ese servicio al aviso de `/legal#forms` (`formsBody` en `src/i18n`).
