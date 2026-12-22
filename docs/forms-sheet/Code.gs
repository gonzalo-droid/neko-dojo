/**
 * Recibe los formularios de nekodojo.app y agrega una fila en esta hoja.
 * Va en Extensiones > Apps Script de la hoja. Pasos: docs/forms-sheet/README.md
 *
 * El sitio solo muestra "Listo, estás en la lista" si recibe {"ok":true}. Si algo falla
 * aquí, Google responde una página HTML y el sitio muestra el error.
 */
const TABS = {
  waitlist: { name: "Lista de espera", header: ["Fecha", "App", "Correo", "Idioma"] },
  contact: { name: "Mensajes", header: ["Fecha", "App", "Nombre", "Correo", "Mensaje", "Idioma"] },
};

// Un texto que empieza con = + - @ se ejecutaría como fórmula: el apóstrofo lo deja como texto.
const cell = (value) => {
  const s = String(value || "").trim().slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
};

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const tab = Object.hasOwn(TABS, data.kind) ? TABS[data.kind] : null;
  if (!tab || !data.email) return reply(false);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActive();
    let sheet = book.getSheetByName(tab.name);
    if (!sheet) sheet = book.insertSheet(tab.name);
    if (sheet.getLastRow() === 0) sheet.appendRow(tab.header);

    const app = cell(data.app);
    const lang = cell(data.locale);
    if (data.kind === "contact") {
      sheet.appendRow([new Date(), app, cell(data.name), cell(data.email), cell(data.message), lang]);
    } else {
      const email = cell(data.email).toLowerCase();
      const plain = (v) => String(v).replace(/^'/, "");
      const exists = sheet.getDataRange().getValues().some((r) => r[1] === plain(app) && r[2] === plain(email));
      if (!exists) sheet.appendRow([new Date(), app, email, lang]);
    }
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return reply(true);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
