import type { Locale } from "@/i18n/config";
import { CONTACT_EMAIL, SITE_URL } from "@/content/site";
import type { LegalDoc } from "./types";

/*
 * Cozy Gift Drop documents, taken from public/privacy.html and public/terms.html of the game repo.
 * The contact email, the studio name and the document URLs were adapted to this site. The combo ranking and
 * when records are uploaded were added here from the game code (1.0.4): privacy.html does not have them yet.
 */

const privacyEs: LegalDoc = {
  sections: [
    {
      heading: "1. Información general",
      blocks: [
        "En Nekodojo respetamos tu privacidad. Esta Política de Privacidad explica qué datos se recopilan, cómo se utilizan y qué opciones de control tienes al jugar Cozy Gift Drop en iOS, Android y Web.",
        "Puedes jugar completamente como invitado sin crear cuenta ni iniciar sesión. Solo tratamos datos en la nube si decides vincular una cuenta o cuando interactúas con servicios publicitarios integrados.",
      ],
    },
    {
      heading: "2. Datos que recopilamos y servicios en la nube (Firebase)",
      blocks: [
        "Para ofrecer funciones opcionales de cuenta y ranking global utilizamos Google Firebase:",
        {
          list: [
            "Firebase Authentication (Google Sign-In y Sign in with Apple): Si eliges iniciar sesión con Google o Apple, procesamos tu identificador único de usuario (UID), el nombre visible y el correo electrónico asociado a tu cuenta (incluido el correo privado reenviado si utilizas Ocultar mi correo de Apple) únicamente para autenticar tu sesión y proteger tus registros.",
            "Cloud Firestore (Perfil y Ranking Global): Cuando juegas con una sesión iniciada, almacenamos tu perfil de jugador en la colección profiles (UID, apodo público elegido de 1 a 16 caracteres y fecha de actualización), tu mejor puntuación en la colección leaderboard (UID, apodo, mejor puntuación, nivel máximo de dulce alcanzado y fecha) y tu mejor combo en la colección combo_leaderboard (UID, apodo, mejor combo, nivel máximo de dulce alcanzado y fecha). El perfil se guarda al iniciar sesión o al cambiar tu apodo. Tus récords se suben al finalizar una partida, al iniciar sesión (incluidos los que hiciste como invitado), al abrir el juego con la sesión iniciada si tus récords locales superan a los guardados, y al pulsar Actualizar ranking. Tu apodo y tus récords son visibles para otras personas en los rankings de Puntos y Combos.",
            "Almacenamiento local en el dispositivo: Sin necesidad de cuenta, la app guarda localmente en tu dispositivo preferencias y progreso de juego (récord local, mejor combo, estado de la partida en curso, monedas, racha diaria, reto diario, temas, stickers, historial de últimas 5 partidas y ajustes de sonido/vibración/brillo).",
          ],
        },
      ],
    },
    {
      heading: "3. Publicidad de terceros, consentimiento UMP y Apple ATT",
      blocks: [
        "Cozy Gift Drop muestra anuncios de terceros a través de Google AdMob (banners inferiores, anuncios recompensados opcionales como Agitar o 2ª Oportunidad, y formatos web compatibles con Google AdSense cuando aplica).",
        {
          list: [
            "Datos tratados por AdMob: Google y sus socios publicitarios pueden recopilar identificadores del dispositivo (IDFA en iOS o Advertising ID en Android), dirección IP aproximada, información de diagnóstico de rendimiento, prevención de fraude e interacciones con los anuncios.",
            "Consentimiento GDPR / UMP: En regiones donde lo exige la normativa (como el EEE, Reino Unido y Suiza), mostramos el formulario de consentimiento de Google User Messaging Platform (UMP) antes de inicializar los anuncios. Puedes revisar o retirar tu consentimiento en cualquier momento desde Ajustes → Opciones de privacidad dentro del juego.",
            "App Tracking Transparency (ATT) en iOS: En dispositivos iOS, solicitamos autorización mediante el diálogo del sistema de Apple antes de acceder al identificador publicitario (IDFA). Si rechazas el seguimiento, seguirás pudiendo jugar normalmente y recibirás únicamente anuncios no personalizados/contextuales según tu configuración.",
          ],
        },
        "Para más información sobre cómo Google gestiona los datos en su red publicitaria, consulta la Política de Privacidad de Google: https://policies.google.com/privacy.",
      ],
    },
    {
      heading: "4. Derecho a eliminar tu cuenta y tus datos (Apple 5.1.1(v) y Google Play)",
      blocks: [
        "Puedes eliminar de forma permanente tu cuenta y todos tus datos asociados directamente desde la aplicación, en cualquier momento y sin trámites externos:",
        {
          list: [
            "Abre Ajustes (icono de engranaje en la barra superior).",
            "Desplázate hasta la sección Cuenta y Datos y pulsa Eliminar Cuenta (o Borrar Progreso Local si juegas como invitado).",
            "Confirma la advertencia y, si es necesario por seguridad, completa la breve reautenticación con Google o Apple.",
          ],
        },
        `Esta acción borra inmediatamente tu perfil en Firestore (profiles), tus entradas en los rankings globales de puntos (leaderboard) y de combos (combo_leaderboard), tu usuario en Firebase Authentication y todo el progreso almacenado localmente en el dispositivo. Si necesitas asistencia adicional para eliminar datos, escríbenos a ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "5. Privacidad de menores",
      blocks: [
        `Cozy Gift Drop no recopila intencionadamente información personal identificable de menores por debajo de la edad mínima legal aplicable sin el consentimiento de sus padres o tutores. Si crees que un menor nos ha proporcionado datos personales, contáctanos en ${CONTACT_EMAIL} para eliminarlos de inmediato.`,
      ],
    },
    {
      heading: "6. Seguridad, conservación y cambios",
      blocks: [
        "Las comunicaciones con Firebase y las redes publicitarias se cifran mediante HTTPS/TLS y están protegidas por reglas de seguridad en Cloud Firestore que restringen la escritura y eliminación exclusivamente al propietario autenticado de cada cuenta. Conservamos los datos de ranking y perfil mientras mantengas tu cuenta activa o hasta que solicites su eliminación.",
        `Podemos actualizar esta política ocasionalmente. La versión vigente estará siempre accesible en la aplicación y en ${SITE_URL}/apps/cozygiftdrop/privacy.`,
      ],
    },
    {
      heading: "7. Contacto",
      blocks: [
        `Si tienes preguntas sobre esta Política de Privacidad o sobre el tratamiento de tus datos, escríbenos a ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  sections: [
    {
      heading: "1. Overview",
      blocks: [
        "At Nekodojo, we respect your privacy. This Privacy Policy explains what information is processed, how it is used, and the choices you have when playing Cozy Gift Drop on iOS, Android, and the Web.",
        "You may play as a guest without creating an account or signing in. Cloud data is processed only if you choose to link an account or when integrated advertising services operate.",
      ],
    },
    {
      heading: "2. Data We Collect & Cloud Services (Firebase)",
      blocks: [
        "To support optional accounts and live global leaderboards, we use Google Firebase:",
        {
          list: [
            "Firebase Authentication (Google Sign-In & Sign in with Apple): If you choose to sign in with Google or Apple, we process your unique user ID (UID), display name, and account email address (including Apple's private relay email when using Hide My Email) strictly to authenticate your session and protect your records.",
            "Cloud Firestore (Profile & Global Leaderboard): While signed in, we store your player profile in the profiles collection (UID, public nickname of 1–16 characters, and update timestamp), your highest score in the leaderboard collection (UID, nickname, best score, highest item tier reached, and timestamp), and your best combo in the combo_leaderboard collection (UID, nickname, best combo, highest item tier reached, and timestamp). Your profile is saved when you sign in or change your nickname. Your records are uploaded when a match ends, when you sign in (including records you set as a guest), when you open the game while signed in if your local records beat the saved ones, and when you tap Refresh ranking. Your nickname and records are visible to other people in the Score and Combos rankings.",
            "Local Device Storage: Whether signed in or playing as a guest, the app stores game progress and preferences locally on your device (local high score, best combo, active session state, coins, daily streak, daily challenge progress, themes, stickers, last 5 completed matches, and sound/haptics/glitter settings).",
          ],
        },
      ],
    },
    {
      heading: "3. Third-Party Advertising, UMP Consent & Apple ATT",
      blocks: [
        "Cozy Gift Drop displays third-party ads powered by Google AdMob (bottom banners, optional rewarded ads such as Shake Jar or 2nd Chance, and compatible Google AdSense web slots where configured).",
        {
          list: [
            "Data Processed by AdMob: Google and its ad partners may collect device identifiers (IDFA on iOS or Advertising ID on Android), approximate IP-based location, crash/performance diagnostics, fraud-prevention signals, and ad interaction metrics.",
            "GDPR / UMP Consent: Where required by law (such as the EEA, UK, and Switzerland), we present the Google User Messaging Platform (UMP) consent form before initializing ads. You can review or withdraw your consent at any time via Settings → Privacy options in the app.",
            "iOS App Tracking Transparency (ATT): On iOS devices, we show Apple's system tracking prompt before accessing the IDFA. If you decline tracking, you can continue playing normally and will only receive non-personalized/contextual ads as permitted by your settings.",
          ],
        },
        "To learn more about how Google handles advertising data, please review Google's Privacy Policy: https://policies.google.com/privacy.",
      ],
    },
    {
      heading: "4. Account & Data Deletion Rights (Apple 5.1.1(v) & Google Play)",
      blocks: [
        "You can permanently delete your account and all associated data directly inside the app at any time without external support requests:",
        {
          list: [
            "Open Settings (gear icon in the top bar).",
            "Scroll to Account & Data and tap Delete Account (or Erase Local Progress if playing as a guest).",
            "Confirm the prompt and, when required for security, complete the quick Google or Apple re-authentication step.",
          ],
        },
        `Confirming deletion permanently removes your Firestore profile (profiles), your entries in the global score (leaderboard) and combo (combo_leaderboard) rankings, your Firebase Authentication user, and all local progress on the device. For any assistance with data deletion, contact ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "5. Children's Privacy",
      blocks: [
        `Cozy Gift Drop does not knowingly collect personal information from children below the applicable legal age without parental consent. If you believe a child has provided personal data, please email ${CONTACT_EMAIL} so we can promptly delete it.`,
      ],
    },
    {
      heading: "6. Security, Retention & Updates",
      blocks: [
        "All communications with Firebase and ad networks use HTTPS/TLS encryption, and Cloud Firestore Security Rules restrict profile and leaderboard modifications and deletions strictly to the authenticated owner. Cloud data is retained while your account remains active or until you delete it.",
        `We may update this Privacy Policy from time to time. The latest version is always available inside the app and at ${SITE_URL}/apps/cozygiftdrop/privacy.`,
      ],
    },
    {
      heading: "7. Contact Us",
      blocks: [
        `If you have any questions about this Privacy Policy or your personal data, please contact us at ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

const termsEs: LegalDoc = {
  sections: [
    {
      heading: "1. Aceptación de los términos",
      blocks: [
        "Al descargar, acceder o jugar a Cozy Gift Drop, aceptas quedar vinculado por estos Términos y Condiciones de Uso y por nuestra Política de Privacidad. Si no estás de acuerdo con alguno de estos términos, por favor deja de utilizar la aplicación.",
      ],
    },
    {
      heading: "2. Licencia de uso",
      blocks: [
        "Nekodojo te concede una licencia personal, limitada, no exclusiva, intransferible y revocable para instalar y utilizar Cozy Gift Drop únicamente con fines de entretenimiento personal y no comercial. No está permitido descompilar, realizar ingeniería inversa, manipular la física/puntuaciones ni explotar vulnerabilidades del servicio.",
      ],
    },
    {
      heading: "3. Cuentas de usuario y Ranking Global",
      blocks: [
        {
          list: [
            "Acceso opcional: Puedes iniciar sesión de forma voluntaria mediante Google Sign-In o Sign in with Apple (a través de Firebase Authentication) para vincular tu perfil y publicar tus mejores puntuaciones en el Ranking Global de Cloud Firestore.",
            "Conducta y apodos: Eres responsable de elegir un nombre visible respetuoso (1–16 caracteres). Nos reservamos el derecho de eliminar puntuaciones o restringir cuentas que utilicen apodos ofensivos o envíen puntuaciones manipuladas artificialmente.",
            "Eliminación voluntaria: Puedes eliminar permanentemente tu cuenta y todos tus datos asociados en cualquier momento desde Ajustes → Cuenta y Datos → Eliminar Cuenta.",
          ],
        },
      ],
    },
    {
      heading: "4. Monedas, temas y elementos virtuales",
      blocks: [
        "Las monedas obtenidas mediante retos diarios, rachas, recompensas, temas del frasco, stickers y efectos visuales dentro de Cozy Gift Drop son elementos virtuales exclusivamente recreativos. No tienen valor monetario real, no son canjeables por dinero ni transferibles entre cuentas o dispositivos, y pueden ajustarse o eliminarse al restablecer el progreso local o eliminar tu cuenta.",
      ],
    },
    {
      heading: "5. Publicidad y servicios de terceros",
      blocks: [
        "La aplicación integra servicios de terceros como Google AdMob (banners y anuncios con recompensa opcionales) y Google Firebase. El uso de dichos servicios está sujeto también a sus respectivos términos y políticas, así como a tus preferencias de consentimiento UMP y App Tracking Transparency (ATT).",
      ],
    },
    {
      heading: "6. Propiedad intelectual",
      blocks: [
        "Todos los derechos sobre el código fuente, gráficos, personajes, efectos de sonido, música, animaciones y la marca Cozy Gift Drop pertenecen a Nekodojo o a sus respectivos licenciantes. Queda prohibida su reproducción o distribución sin autorización expresa.",
      ],
    },
    {
      heading: "7. Disponibilidad y limitación de responsabilidad",
      blocks: [
        "Cozy Gift Drop se ofrece «tal cual» y «según disponibilidad». Aunque trabajamos para mantener la estabilidad de los servidores de ranking y la compatibilidad en iOS, Android y Web, no garantizamos un funcionamiento ininterrumpido ni libre de errores. En la medida máxima permitida por la ley aplicable, Nekodojo no será responsable de daños indirectos o pérdida de progreso local derivada de fallos del dispositivo o eliminación de datos del navegador/app.",
      ],
    },
    {
      heading: "8. Modificaciones y contacto",
      blocks: [
        `Podemos actualizar estos Términos y Condiciones cuando incorporemos nuevas funciones o requisitos legales. La versión vigente estará disponible en ${SITE_URL}/apps/cozygiftdrop/terms y dentro de la propia aplicación. Para consultas o soporte, contáctanos en ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

const termsEn: LegalDoc = {
  sections: [
    {
      heading: "1. Acceptance of Terms",
      blocks: [
        "By downloading, accessing, or playing Cozy Gift Drop, you agree to be bound by these Terms and Conditions of Use and our Privacy Policy. If you do not agree with any part of these terms, please discontinue using the application.",
      ],
    },
    {
      heading: "2. License to Use",
      blocks: [
        "Nekodojo grants you a personal, limited, non-exclusive, non-transferable, revocable license to install and play Cozy Gift Drop solely for personal, non-commercial entertainment. You may not reverse-engineer, decompile, tamper with gameplay physics/scores, or exploit vulnerabilities in the app or backend services.",
      ],
    },
    {
      heading: "3. User Accounts & Global Leaderboard",
      blocks: [
        {
          list: [
            "Optional Sign-In: You may optionally sign in using Google Sign-In or Sign in with Apple (powered by Firebase Authentication) to link your profile and submit high scores to the Cloud Firestore Global Leaderboard.",
            "Fair Play & Nicknames: You are responsible for choosing an appropriate display name (1–16 characters). We reserve the right to remove scores or restrict access for offensive nicknames or artificially manipulated scores.",
            "Account Deletion: You may permanently delete your account and all associated cloud and local data at any time via Settings → Account & Data → Delete Account.",
          ],
        },
      ],
    },
    {
      heading: "4. Virtual Coins, Themes & Items",
      blocks: [
        "Coins earned from daily challenges, streaks, jar themes, stickers, and visual customizations inside Cozy Gift Drop are virtual in-game items for entertainment only. They hold no real-world monetary value, cannot be redeemed for currency, are non-transferable, and are permanently cleared if you erase local progress or delete your account.",
      ],
    },
    {
      heading: "5. Advertising & Third-Party Services",
      blocks: [
        "The app integrates third-party services including Google AdMob (banners and optional rewarded ads) and Google Firebase. Use of these services is subject to their respective terms and policies, as well as your UMP consent and iOS App Tracking Transparency (ATT) choices.",
      ],
    },
    {
      heading: "6. Intellectual Property",
      blocks: [
        "All rights, title, and interest in the source code, artwork, characters, audio, music, animations, and the Cozy Gift Drop brand belong to Nekodojo or its licensors. Unauthorized copying or redistribution is prohibited.",
      ],
    },
    {
      heading: "7. Availability & Limitation of Liability",
      blocks: [
        "Cozy Gift Drop is provided \"as is\" and \"as available.\" While we strive to maintain reliable leaderboard services and cross-platform compatibility on iOS, Android, and Web, uninterrupted or error-free operation is not guaranteed. To the maximum extent permitted by applicable law, Nekodojo is not liable for indirect damages or loss of local device data.",
      ],
    },
    {
      heading: "8. Updates & Contact",
      blocks: [
        `We may revise these Terms from time to time as features or legal requirements evolve. The current version is always available at ${SITE_URL}/apps/cozygiftdrop/terms and inside the app. For questions or support, contact ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

export const cozygiftdropLegal: Record<"privacy" | "terms", Record<Locale, LegalDoc>> = {
  privacy: { es: privacyEs, en: privacyEn },
  terms: { es: termsEs, en: termsEn },
};
