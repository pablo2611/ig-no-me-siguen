/* Textos y ajustes compartidos (idioma, tema y cuentas conservadas). */
(function (root) {
  const TEXT = {
    es: {
      appTitle: "No me siguen", langName: "Cambiar a inglés", theme: "Cambiar tema", menu: "Más opciones",
      homeTitle: "¿Quién no te sigue de vuelta?",
      homeText: "Elige de dónde sacar los datos. Los resultados se quedan en este navegador.",
      localTitle: "Usar mi exportación", localText: "Sube el ZIP de Instagram. Sin consultas ni riesgo de límites.",
      liveTitle: "Analizar en vivo", liveText: "Usa la sesión abierta en este navegador. Instagram puede limitarlo.",
      homeFine: "Proyecto independiente, sin relación con Instagram ni Meta.",
      notBack: "no te siguen", following: "seguidos", followers: "seguidores",
      confirmYes: "Analizar esta cuenta", confirmNo: "Descartar",
      stop: "Detener", resume: "Continuar", newAnalysis: "Nuevo análisis", export: "Exportar", auto: "Dejar de seguir…",
      tabPending: "Pendientes", tabKept: "Conservadas", tabDone: "Hechas",
      search: "Buscar usuario o nombre", sort: "Ordenar", sortFound: "Por hallazgo", sortName: "A–Z", showMore: "Mostrar más",
      keep: "Conservar a @{u}", unkeep: "Dejar de conservar a @{u}",
      unfollow: "Dejar de seguir", unfollowSure: "¿Confirmar?", unfollowed: "Dejaste de seguir esta cuenta", unfollowPending: "Procesando…",
      emptyPending: "No hay cuentas pendientes.", emptyWaiting: "Las cuentas aparecerán aquí a medida que se confirmen.",
      emptyKept: "Marca con la estrella las cuentas que quieras seguir aunque no te sigan. El modo automático las omite.",
      emptyDone: "Todavía no dejaste de seguir a nadie desde aquí.", emptySearch: "Ninguna cuenta coincide con la búsqueda.",
      exportTitle: "Exportar resultados", exportHtml: "Informe HTML", exportHtmlText: "Con fotos, buscador y enlaces", exportHtmlLocal: "Con buscador y enlaces",
      exportCsvText: "Para Excel o Google Sheets", exportTxtText: "Lista simple con enlaces", copy: "Copiar usuarios", copyText: "Solo los nombres, uno por línea",
      copied: "Usuarios copiados.", exported: "Archivo generado.",
      menuTitle: "Opciones", pause: "Pausar 48 horas", pauseText: "Bloquea dejar de seguir",
      report: "Reportar un problema", reportText: "Abre GitHub sin incluir datos de tu cuenta",
      clear: "Borrar resultados", clearSure: "¿Borrar lista?", clearText: "Elimina el análisis en vivo guardado",
      autoTitle: "Dejar de seguir con pausas", autoAmount: "Cantidad de cuentas",
      autoText: "Se procesan de una en una, con 6 a 12 minutos entre cada una. Te quedan {n} de {max} en 24 horas; se recomiendan 5. Las cuentas conservadas se omiten.",
      autoRisk: "Entiendo que Instagram puede restringir mi cuenta por usar automatización.",
      quotaUsed: "Llegaste al límite de {max} cuentas en 24 horas. Vuelve a intentarlo a partir del {t}.",
      start: "Empezar", cancel: "Cancelar",
      unlock: "Quitar pausa", unlockTitle: "¿Ya revisaste Instagram?",
      unlockText: "Abre Instagram antes de continuar. Si muestra un límite, un aviso o una verificación, resuélvelo y conserva la pausa.",
      lockManual: "Dejar de seguir está en pausa hasta el {t}. Puedes seguir analizando.", lockGuard: "{r} En pausa hasta el {t}.",
      unresolved: "Instagram no devolvió datos de {n} cuentas; no se cuentan como confirmadas.",
      running: "Ya hay una tarea en curso.", working: "Un momento…",
      // Navegación y ajustes
      back: "Inicio", settings: "Ajustes", doneBtn: "Listo", unfollowFailed: "No se pudo dejar de seguir", availableAgain: "Disponible de nuevo el {t}.", ok: "Entendido",
      language: "Idioma", appearance: "Apariencia", themeAuto: "Auto", themeLight: "Claro", themeDark: "Oscuro",
      startSection: "Empezar", lastSection: "Último análisis", dataSection: "Datos y ayuda",
      lastRunning: "Análisis en curso", lastUnfollowing: "Dejando de seguir", lastPaused: "Análisis en pausa", lastError: "Necesita tu atención",
      ofChecked: "{a} de {b} revisadas", reading: "Leyendo a quién sigues", checking: "Comprobando quién te sigue", detecting: "Buscando tu cuenta",
      foundSoFar: "{n} encontradas hasta ahora", unfollowingTitle: "Dejando de seguir", unfollowProgress: "{a} de {b} cuentas",
      nextIn: "Siguiente en {t}", canClose: "Puedes cerrar esta ventana. Seguirá en segundo plano.",
      stopped: "En pausa", stoppedText: "Se guardó el progreso. Continúa cuando quieras.",
      seeProfile: "Ver perfil en Instagram", keepAction: "Conservar", keepHint: "El modo automático la omitirá",
      unkeepAction: "Dejar de conservar", keptToast: "@{u} conservada", unkeptToast: "@{u} ya no está conservada", undo: "Deshacer",
      unfollowAsk: "¿Dejar de seguir a @{u}?", unfollowAskText: "Si la cuenta es privada, tendrás que volver a pedir permiso para seguirla.", unfollowStarted: "Dejando de seguir a @{u}",
      replaceTitle: "¿Empezar otro análisis?", replaceText: "Reemplazará el último resultado. Expórtalo antes si quieres conservarlo.", replaceGo: "Empezar de nuevo",
      deleteTitle: "¿Borrar el último análisis?", deleteText: "Se elimina de este navegador. No cambia nada en Instagram.", deleteGo: "Borrar análisis", deleted: "Análisis borrado",
      pauseTitle: "¿Pausar 48 horas?", pauseAskText: "No podrás dejar de seguir a nadie desde aquí durante ese tiempo. Analizar seguirá disponible.", pauseGo: "Pausar", pausedToast: "Pausa activada",
      again: "Repetir", autoShort: "Automático", allGood: "Todos te siguen de vuelta", allGoodText: "No hay ninguna cuenta pendiente.", more: "Más", less: "Menos",
      retry: "Reintentar", openInstagram: "Abrir Instagram", useExport: "Usar mi exportación", reload: "Recargar extensión", details: "Detalle técnico",
      err_offline: "Sin conexión", err_offline_x: "Conéctate a internet y vuelve a intentarlo.",
      err_session: "Inicia sesión en Instagram", err_session_x: "Abre Instagram en este mismo navegador, entra en tu cuenta y vuelve aquí.",
      err_login_required: "Tu sesión caducó", err_login_required_x: "Instagram pide que entres de nuevo. Hazlo y vuelve aquí.",
      err_network: "No se pudo conectar", err_network_x: "Se intentó varias veces. Revisa tu conexión o si un bloqueador está frenando Instagram.",
      err_timeout: "Instagram no responde", err_timeout_x: "Tardó demasiado. Espera un momento y vuelve a intentarlo.",
      err_server: "Instagram tiene problemas", err_server_x: "El fallo es de sus servidores. Prueba dentro de unos minutos.",
      err_rate_limit: "Instagram pide ir más despacio", err_rate_limit_x: "Detuvimos todo para proteger tu cuenta. No insistas hasta que termine la pausa.",
      err_soft_block: "Instagram frenó esta acción", err_soft_block_x: "Detuvimos todo para proteger tu cuenta. Abre Instagram y revisa si hay algún aviso.",
      err_challenge: "Instagram quiere verificar que eres tú", err_challenge_x: "Abre Instagram y completa la verificación antes de seguir.",
      err_account_changed: "Cambiaste de cuenta", err_account_changed_x: "El análisis era de otra cuenta. Empieza uno nuevo con la actual.",
      err_incomplete: "Instagram envió datos incompletos", err_incomplete_x: "Paramos para no darte un resultado equivocado. Vuelve a intentarlo más tarde.",
      err_quota: "Llegaste al límite de hoy", err_quota_x: "El máximo es de 12 cuentas en 24 horas, para cuidar tu cuenta.",
      err_locked: "Hay una pausa activa", err_locked_x: "Espera a que termine o revisa Instagram antes de quitarla.",
      err_nothing: "No queda nada pendiente", err_nothing_x: "No hay cuentas disponibles para esta acción.",
      err_worker: "La extensión dejó de responder", err_worker_x: "Recárgala para continuar. Tus cuentas conservadas no se pierden.",
      err_unknown: "Algo salió mal", err_unknown_x: "Vuelve a intentarlo. Si se repite, repórtalo desde Ajustes.",
      photoLoading: "Cargando en HD…", photoOpen: "Abrir imagen", photoView: "Ver foto de @{u}", err_no_photo: "No hay foto en HD disponible", err_no_photo_x: "Instagram no la entregó para esta cuenta.", err_busy: "Espera a que termine la tarea en curso", err_busy_x: "Después podrás cargar las fotos.",
      loadPhotos: "Mostrar fotos de perfil", loadPhotosText: "Se conecta a Instagram con tu sesión para leer las cuentas que sigues. Tu exportación no se envía.",
      loadPhotosGo: "Conectar y cargar", loadPhotosStop: "Detener fotos", photosProgress: "{n} fotos cargadas", photosDone: "Fotos cargadas: {n}",
      lockedUntil: "En pausa hasta el {t}",
      // Errores de archivo: qué hacer
      errTitle: "No pudimos usar ese archivo", loadingTitle: "Comparando tus listas…", tryAgain: "Elegir otro archivo",
      exportSheetText: "Se exporta la lista que estás viendo: {n} cuentas.", compareTitle: "Seguimiento",
      // Página de análisis local
      pageTitle: "Analizar exportación · No me siguen",
      localH1: "Descubre quién no te sigue, sin conectarte a Instagram",
      localLead: "Sube el ZIP que descargaste de Instagram. Se lee aquí mismo y no se envía a ningún sitio.",
      drop: "Arrastra aquí tu ZIP o los archivos JSON", dropOr: "También puedes elegirlos desde tu equipo", choose: "Elegir archivos",
      howTitle: "Cómo conseguir el archivo",
      how1: "En Instagram, abre Centro de cuentas → Tu información y permisos → Exportar tu información.",
      how2: "Pide «Seguidores y seguidos» en formato JSON y desde el principio.",
      how3: "Cuando Instagram te avise, descarga el ZIP y súbelo aquí sin descomprimir.",
      another: "Analizar otro archivo",
      resultTitle: "{n} cuentas no te siguen de vuelta", resultTitle1: "1 cuenta no te sigue de vuelta", resultTitle0: "Todas las cuentas que sigues te siguen",
      resultMeta: "Sigues a {a} cuentas y te siguen {b}. {c} son mutuas.",
      skipped: "Se omitieron {n} entradas sin un nombre de usuario válido.",
      groupMissing: "No te siguen", groupLost: "Dejaron de seguirte", groupGained: "Nuevos seguidores", groupMutual: "Mutuos", groupFans: "Solo te siguen", groupDeleted: "Eliminadas",
      sortNewest: "Seguidas hace menos", sortOldest: "Seguidas hace más", since: "La sigues desde el {d}", sinceFollower: "Te sigue desde el {d}", mutualSince: "Desde el {d}",
      hideKept: "Ocultar conservadas", openProfile: "Abrir perfil",
      remember: "Guardar para comparar", forget: "Borrar análisis guardado",
      rememberText: "Guarda este análisis en el navegador. La próxima vez verás quién dejó de seguirte y quién es nuevo.",
      rememberSaved: "Análisis guardado. Compáralo subiendo una exportación más reciente.",
      compared: "Comparado con el análisis guardado el {d}.",
      forgotten: "Se borró el análisis guardado.",
      snapshotNote: "Los datos corresponden al día de la exportación. Alguien puede faltar por haber cambiado de nombre o desactivado su cuenta: revisa el perfil antes de decidir.",
      emptyGroup: "No hay cuentas en este grupo.",
      errEmpty_t: "Aquí no están tus conexiones", errHtml_t: "La exportación está en HTML", errFollowers_t: "Faltan tus seguidores", errFollowing_t: "Faltan tus seguidos", errFormat_t: "Formato no reconocido", errJson_t: "Archivo dañado o incompleto", errZip_t: "El ZIP no se puede abrir", errSize_t: "Archivo demasiado grande", errRead_t: "No se pudo leer el archivo", errRead: "Quizá se movió, se borró o está abierto en otro programa. Vuelve a elegirlo.",
      errEmpty: "Elige el ZIP de Instagram o sus archivos JSON.",
      errHtml: "Esta exportación está en formato HTML. Pide otra a Instagram y elige JSON.",
      errFollowers: "Falta el archivo de seguidores (followers_1.json). Sube el ZIP completo o añade ese archivo.",
      errFollowing: "Falta el archivo de seguidos (following.json). Sube el ZIP completo o añade ese archivo.",
      errFormat: "El archivo {f} no tiene el formato esperado.",
      errJson: "No se pudo leer {f}. Comprueba que se haya descargado completo.",
      errZip: "No se pudo abrir el ZIP. Comprueba que se haya descargado completo.",
      errSize: "Los archivos son demasiado grandes para analizarlos aquí.",
      errStorage: "No se pudo guardar el análisis en este navegador.",
    },
    en: {
      appTitle: "Not following back", langName: "Switch to Spanish", theme: "Switch theme", menu: "More options",
      homeTitle: "Who doesn’t follow you back?",
      homeText: "Choose where the data comes from. Results stay in this browser.",
      localTitle: "Use my export", localText: "Upload Instagram’s ZIP. No requests, no risk of limits.",
      liveTitle: "Analyze live", liveText: "Uses the session open in this browser. Instagram may limit it.",
      homeFine: "Independent project, not affiliated with Instagram or Meta.",
      notBack: "not following back", following: "following", followers: "followers",
      confirmYes: "Analyze this account", confirmNo: "Discard",
      stop: "Stop", resume: "Continue", newAnalysis: "New analysis", export: "Export", auto: "Unfollow…",
      tabPending: "Pending", tabKept: "Kept", tabDone: "Done",
      search: "Search username or name", sort: "Sort", sortFound: "As found", sortName: "A–Z", showMore: "Show more",
      keep: "Keep @{u}", unkeep: "Stop keeping @{u}",
      unfollow: "Unfollow", unfollowSure: "Confirm?", unfollowed: "You unfollowed this account", unfollowPending: "Processing…",
      emptyPending: "No pending accounts.", emptyWaiting: "Accounts will appear here as they are confirmed.",
      emptyKept: "Star the accounts you want to follow even if they don’t follow you. Automatic mode skips them.",
      emptyDone: "You haven’t unfollowed anyone from here yet.", emptySearch: "No accounts match your search.",
      exportTitle: "Export results", exportHtml: "HTML report", exportHtmlText: "With photos, search and links", exportHtmlLocal: "With search and links",
      exportCsvText: "For Excel or Google Sheets", exportTxtText: "Simple list with links", copy: "Copy usernames", copyText: "Names only, one per line",
      copied: "Usernames copied.", exported: "File created.",
      menuTitle: "Options", pause: "Pause for 48 hours", pauseText: "Blocks unfollowing",
      report: "Report a problem", reportText: "Opens GitHub without your account data",
      clear: "Delete results", clearSure: "Delete list?", clearText: "Removes the saved live analysis",
      autoTitle: "Unfollow with pauses", autoAmount: "Number of accounts",
      autoText: "Accounts are processed one at a time, 6 to 12 minutes apart. You have {n} of {max} left in 24 hours; 5 is recommended. Kept accounts are skipped.",
      autoRisk: "I understand Instagram may restrict my account for using automation.",
      quotaUsed: "You reached the limit of {max} accounts in 24 hours. Try again from {t}.",
      start: "Start", cancel: "Cancel",
      unlock: "Remove pause", unlockTitle: "Have you checked Instagram?",
      unlockText: "Open Instagram before continuing. If it shows a limit, warning or verification, resolve it and keep the pause.",
      lockManual: "Unfollowing is paused until {t}. You can still analyze.", lockGuard: "{r} Paused until {t}.",
      unresolved: "Instagram returned no data for {n} accounts; they are not counted as confirmed.",
      running: "A task is already running.", working: "One moment…",
      // Navegación y ajustes
      back: "Home", settings: "Settings", doneBtn: "Done", unfollowFailed: "Couldn’t unfollow", availableAgain: "Available again on {t}.", ok: "Got it",
      language: "Language", appearance: "Appearance", themeAuto: "Auto", themeLight: "Light", themeDark: "Dark",
      startSection: "Get started", lastSection: "Last analysis", dataSection: "Data and help",
      lastRunning: "Analysis in progress", lastUnfollowing: "Unfollowing", lastPaused: "Analysis paused", lastError: "Needs your attention",
      ofChecked: "{a} of {b} checked", reading: "Reading who you follow", checking: "Checking who follows you", detecting: "Finding your account",
      foundSoFar: "{n} found so far", unfollowingTitle: "Unfollowing", unfollowProgress: "{a} of {b} accounts",
      nextIn: "Next in {t}", canClose: "You can close this window. It continues in the background.",
      stopped: "Paused", stoppedText: "Your progress is saved. Continue whenever you like.",
      seeProfile: "View profile on Instagram", keepAction: "Keep", keepHint: "Automatic mode will skip it",
      unkeepAction: "Stop keeping", keptToast: "@{u} kept", unkeptToast: "@{u} is no longer kept", undo: "Undo",
      unfollowAsk: "Unfollow @{u}?", unfollowAskText: "If the account is private, you will have to request to follow it again.", unfollowStarted: "Unfollowing @{u}",
      replaceTitle: "Start another analysis?", replaceText: "It will replace the last result. Export it first if you want to keep it.", replaceGo: "Start over",
      deleteTitle: "Delete the last analysis?", deleteText: "It is removed from this browser. Nothing changes on Instagram.", deleteGo: "Delete analysis", deleted: "Analysis deleted",
      pauseTitle: "Pause for 48 hours?", pauseAskText: "You won’t be able to unfollow anyone from here during that time. Analyzing stays available.", pauseGo: "Pause", pausedToast: "Pause activated",
      again: "Repeat", autoShort: "Automatic", allGood: "Everyone follows you back", allGoodText: "There are no pending accounts.", more: "More", less: "Less",
      retry: "Try again", openInstagram: "Open Instagram", useExport: "Use my export", reload: "Reload extension", details: "Technical details",
      err_offline: "You’re offline", err_offline_x: "Connect to the internet and try again.",
      err_session: "Sign in to Instagram", err_session_x: "Open Instagram in this same browser, sign in and come back here.",
      err_login_required: "Your session expired", err_login_required_x: "Instagram wants you to sign in again. Do that and come back here.",
      err_network: "Couldn’t connect", err_network_x: "We tried several times. Check your connection, or whether a blocker is stopping Instagram.",
      err_timeout: "Instagram isn’t responding", err_timeout_x: "It took too long. Wait a moment and try again.",
      err_server: "Instagram is having problems", err_server_x: "The fault is on their servers. Try again in a few minutes.",
      err_rate_limit: "Instagram asked to slow down", err_rate_limit_x: "We stopped everything to protect your account. Don’t retry until the pause ends.",
      err_soft_block: "Instagram blocked this action", err_soft_block_x: "We stopped everything to protect your account. Open Instagram and check for a warning.",
      err_challenge: "Instagram wants to verify it’s you", err_challenge_x: "Open Instagram and complete the verification before continuing.",
      err_account_changed: "You switched accounts", err_account_changed_x: "The analysis was for another account. Start a new one with the current account.",
      err_incomplete: "Instagram sent incomplete data", err_incomplete_x: "We stopped so you don’t get a wrong result. Try again later.",
      err_quota: "You reached today’s limit", err_quota_x: "The maximum is 12 accounts in 24 hours, to look after your account.",
      err_locked: "A pause is active", err_locked_x: "Wait for it to end, or check Instagram before removing it.",
      err_nothing: "Nothing left to do", err_nothing_x: "There are no accounts available for this action.",
      err_worker: "The extension stopped responding", err_worker_x: "Reload it to continue. Your kept accounts are not lost.",
      err_unknown: "Something went wrong", err_unknown_x: "Try again. If it keeps happening, report it from Settings.",
      photoLoading: "Loading in HD…", photoOpen: "Open image", photoView: "View photo of @{u}", err_no_photo: "No HD photo available", err_no_photo_x: "Instagram didn’t provide one for this account.", err_busy: "Wait for the current task to finish", err_busy_x: "You can load photos afterwards.",
      loadPhotos: "Show profile photos", loadPhotosText: "Connects to Instagram with your session to read the accounts you follow. Your export is not sent.",
      loadPhotosGo: "Connect and load", loadPhotosStop: "Stop photos", photosProgress: "{n} photos loaded", photosDone: "Photos loaded: {n}",
      lockedUntil: "Paused until {t}",
      // Errores de archivo: qué hacer
      errTitle: "We couldn’t use that file", loadingTitle: "Comparing your lists…", tryAgain: "Choose another file",
      exportSheetText: "Exports the list you are viewing: {n} accounts.", compareTitle: "Tracking",
      pageTitle: "Analyze export · Not following back",
      localH1: "Find out who doesn’t follow you, without connecting to Instagram",
      localLead: "Upload the ZIP you downloaded from Instagram. It is read right here and never sent anywhere.",
      drop: "Drop your ZIP or JSON files here", dropOr: "You can also pick them from your computer", choose: "Choose files",
      howTitle: "How to get the file",
      how1: "In Instagram, open Accounts Center → Your information and permissions → Export your information.",
      how2: "Request “Followers and following” in JSON format, for all time.",
      how3: "When Instagram notifies you, download the ZIP and upload it here without extracting it.",
      another: "Analyze another file",
      resultTitle: "{n} accounts don’t follow you back", resultTitle1: "1 account doesn’t follow you back", resultTitle0: "Everyone you follow follows you back",
      resultMeta: "You follow {a} accounts and {b} follow you. {c} are mutual.",
      skipped: "Skipped {n} entries without a valid username.",
      groupMissing: "Not following back", groupLost: "Unfollowed you", groupGained: "New followers", groupMutual: "Mutual", groupFans: "Only follow you", groupDeleted: "Deleted",
      sortNewest: "Followed most recently", sortOldest: "Followed longest ago", since: "You follow since {d}", sinceFollower: "Follows you since {d}", mutualSince: "Since {d}",
      hideKept: "Hide kept accounts", openProfile: "Open profile",
      remember: "Save to compare", forget: "Delete saved analysis",
      rememberText: "Saves this analysis in the browser. Next time you’ll see who unfollowed you and who is new.",
      rememberSaved: "Analysis saved. Compare it by uploading a more recent export.",
      compared: "Compared with the analysis saved on {d}.",
      forgotten: "Saved analysis deleted.",
      snapshotNote: "Data reflects the day of the export. Someone may be missing because they renamed or deactivated their account: check the profile before deciding.",
      emptyGroup: "No accounts in this group.",
      errEmpty_t: "Your connections aren’t in here", errHtml_t: "The export is in HTML", errFollowers_t: "Your followers are missing", errFollowing_t: "The accounts you follow are missing", errFormat_t: "Format not recognized", errJson_t: "Damaged or incomplete file", errZip_t: "The ZIP can’t be opened", errSize_t: "File too large", errRead_t: "Couldn’t read the file", errRead: "It may have been moved, deleted or opened in another program. Choose it again.",
      errEmpty: "Choose Instagram’s ZIP or its JSON files.",
      errHtml: "This export is in HTML format. Request another one from Instagram and choose JSON.",
      errFollowers: "The followers file (followers_1.json) is missing. Upload the full ZIP or add that file.",
      errFollowing: "The following file (following.json) is missing. Upload the full ZIP or add that file.",
      errFormat: "The file {f} is not in the expected format.",
      errJson: "Could not read {f}. Check that it downloaded completely.",
      errZip: "Could not open the ZIP. Check that it downloaded completely.",
      errSize: "The files are too large to analyze here.",
      errStorage: "Could not save the analysis in this browser.",
    },
  };

  const ICONS = {
    gear: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>',
    file: '<path d="M12 15V4m-4 4 4-4 4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
    live: '<path d="M13 3 5 13.5h6L10.5 21 19 10.5h-6z"/>',
    next: '<path d="m9 5 7 7-7 7"/>', back: '<path d="m15 5-7 7 7 7"/>',
    share: '<path d="M12 15V3.5m-4 4 4-4 4 4M8 11H6v9.5h12V11h-2"/>',
    unfollow: '<circle cx="10" cy="8" r="4"/><path d="M3 20c.5-4 3.3-6 7-6s6.5 2 7 6M16.5 10H22"/>',
    again: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L20 9.3M20 4v5.3h-5.3"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.900.8-4.3 4.1 1 5.900-5.2-2.8-5.2 2.8 1-5.900-4.3-4.1 5.900-.8z"/>',
    open: '<path d="M9 5H5v14h14v-4M13 4h7v7M20 4l-9 9"/>', check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    pause: '<path d="M9 6v12M15 6v12" stroke-width="3"/>', bug: '<path d="M4 5h16v11h-9l-4 4v-4H4zM12 8v3.5M12 13.5h.01"/>',
    photo: '<circle cx="12" cy="9.5" r="3.5"/><path d="M5.5 20c.5-4 3-5.5 6.5-5.5s6 1.5 6.5 5.5M4 8V4h4M16 4h4v4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>', alert: '<path d="M12 4v9.5M12 19.5h.01" stroke-width="3"/>', table: '<path d="M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14"/>',
    text: '<path d="M5 6h14M5 12h14M5 18h9"/>', copy: '<path d="M8 8h12v12H8zM16 8V4H4v12h4"/>', globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17-5-5-5-12 0-17z"/>',
  };

  const SETTINGS_KEY = "ig_unfollowers_ui_settings_v1";
  const KEEP_KEY = "ig_keep_v1";
  const ui = {
    lang: "es", theme: "auto", kept: new Set(),
    t(key, vars = {}) {
      return (TEXT[ui.lang][key] ?? TEXT.es[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
    },
    num: (value) => (value === null || value === undefined || value === "" ? "—" : Number(value).toLocaleString(ui.lang === "en" ? "en-US" : "es-ES", { useGrouping: "always" })),
    date: (value, time = false) => new Date(value).toLocaleString(ui.lang === "en" ? "en-US" : "es-ES", time ? { dateStyle: "medium", timeStyle: "short" } : { dateStyle: "medium" }),
    icon: (name) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`,
    apply() {
      document.documentElement.lang = ui.lang;
      document.documentElement.dataset.theme = ui.theme === "auto" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : ui.theme;
      for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = ui.t(el.dataset.i18n);
      for (const el of document.querySelectorAll("[data-label]")) { el.title = ui.t(el.dataset.label); el.setAttribute("aria-label", el.title); }
      for (const el of document.querySelectorAll("[data-icon]:empty")) el.innerHTML = ui.icon(el.dataset.icon);
      for (const el of document.querySelectorAll("[data-set-lang]")) el.setAttribute("aria-pressed", String(el.dataset.setLang === ui.lang));
      for (const el of document.querySelectorAll("[data-set-theme]")) el.setAttribute("aria-pressed", String(el.dataset.setTheme === ui.theme));
    },
    async load(onChange) {
      const data = await chrome.storage.local.get([SETTINGS_KEY, KEEP_KEY]);
      const saved = data[SETTINGS_KEY] || {};
      ui.lang = saved.lang === "en" || (!saved.lang && !navigator.language.startsWith("es")) ? "en" : "es";
      ui.theme = saved.theme || "auto";
      ui.kept = new Set(data[KEEP_KEY] || []);
      const change = (patch) => {
        Object.assign(ui, patch);
        ui.apply(); onChange();
        chrome.storage.local.set({ [SETTINGS_KEY]: { lang: ui.lang, theme: ui.theme } });
      };
      document.addEventListener("click", (event) => {
        const button = event.target.closest?.("[data-set-lang],[data-set-theme]");
        if (button?.dataset.setLang) change({ lang: button.dataset.setLang });
        if (button?.dataset.setTheme) change({ theme: button.dataset.setTheme });
      });
      matchMedia("(prefers-color-scheme: light)").addEventListener("change", ui.apply);
      ui.setupSheets();
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== "local" || !changes[KEEP_KEY]) return;
        ui.kept = new Set(changes[KEEP_KEY].newValue || []);
        onChange();
      });
      ui.apply();
    },
    isKept: (username) => ui.kept.has(String(username).toLowerCase()),
    // Se relee antes de escribir para no pisar cambios hechos en otra pestaña.
    async toggleKeep(username) {
      const key = String(username).toLowerCase();
      const next = new Set((await chrome.storage.local.get(KEEP_KEY))[KEEP_KEY] || []);
      if (!next.delete(key)) next.add(key);
      await chrome.storage.local.set({ [KEEP_KEY]: [...next] });
    },
    keepButton(username) {
      const kept = ui.isKept(username);
      const button = document.createElement("button");
      button.type = "button"; button.className = "icon-btn"; button.dataset.keep = username;
      button.setAttribute("aria-pressed", String(kept));
      button.title = ui.t(kept ? "unkeep" : "keep", { u: username });
      button.setAttribute("aria-label", button.title);
      button.innerHTML = ui.icon("star");
      return button;
    },
    // Hojas inferiores: se cierran con el fondo, el tirador, Esc o arrastrando hacia abajo.
    setupSheets() {
      for (const sheet of document.querySelectorAll("dialog")) {
        const grab = document.createElement("div");
        grab.className = "grab";
        sheet.prepend(grab);
        sheet.addEventListener("click", (event) => {
          if (event.target === sheet || event.target.closest("[data-close]")) sheet.close();
        });
        let from = null;
        grab.addEventListener("pointerdown", (event) => { from = event.clientY; grab.setPointerCapture(event.pointerId); sheet.style.transition = "none"; });
        grab.addEventListener("pointermove", (event) => { if (from !== null) sheet.style.transform = `translateY(${Math.max(0, event.clientY - from)}px)`; });
        const end = (event) => {
          if (from === null) return;
          const moved = event.clientY - from;
          from = null; sheet.style.transition = ""; sheet.style.transform = "";
          if (moved > 60) sheet.close();
        };
        grab.addEventListener("pointerup", end);
        grab.addEventListener("pointercancel", end);
      }
    },
    // Pregunta con hoja inferior. Resuelve true solo si se pulsa la acción.
    confirm({ title, text, action, danger = false }) {
      const sheet = document.getElementById("askSheet"), go = document.getElementById("askGo");
      document.getElementById("askTitle").textContent = title;
      document.getElementById("askText").textContent = text;
      go.textContent = action; go.className = `btn big ${danger ? "danger" : "primary"}`;
      return new Promise((resolve) => {
        let accepted = false;
        go.onclick = () => { accepted = true; sheet.close(); };
        sheet.addEventListener("close", () => resolve(accepted), { once: true });
        sheet.showModal();
      });
    },
    toast(text, action) {
      const box = document.getElementById("toast");
      box.replaceChildren(text);
      if (action) {
        const button = document.createElement("button");
        button.type = "button"; button.textContent = action.label;
        button.onclick = () => { box.classList.remove("show"); action.run(); };
        box.append(button);
      }
      box.classList.add("show");
      clearTimeout(ui.toastTimer);
      ui.toastTimer = setTimeout(() => box.classList.remove("show"), action ? 5000 : 2600);
    },
    // Carga una imagen; si el servidor impide mostrarla directamente, la descarga con el permiso de la extensión.
    images: new Map(),
    loadImage(src) {
      const show = (url) => new Promise((resolve, reject) => {
        const img = new Image();
        img.alt = ""; img.referrerPolicy = "no-referrer";
        img.onload = () => resolve(url); img.onerror = () => reject(new Error("image"));
        img.src = url;
      });
      if (!ui.images.has(src)) {
        ui.images.set(src, show(src).catch(async () => {
          const response = await fetch(src, { credentials: "omit", referrerPolicy: "no-referrer" });
          if (!response.ok) throw new Error("image");
          return show(URL.createObjectURL(await response.blob()));
        }));
      }
      return ui.images.get(src);
    },
    async fillAvatar(box, username, src) {
      const token = `${username}|${src || ""}`;
      box.dataset.photo = token;
      box.textContent = (String(username || "").match(/[a-z0-9]/i)?.[0] || "@").toUpperCase();
      if (/^(https:\/\/|data:image\/)/i.test(src || "")) await ui.swapPhoto(box, src, token);
    },
    // Cambia la foto sin pasar por la inicial. Se ignora si el recuadro ya muestra otra cuenta.
    async swapPhoto(box, src, token = box.dataset.photo) {
      try {
        const url = await ui.loadImage(src);
        if (box.dataset.photo !== token) return;
        const img = new Image();
        img.alt = ""; img.referrerPolicy = "no-referrer"; img.src = url;
        await img.decode().catch(() => {});
        if (box.dataset.photo === token) box.replaceChildren(img);
      } catch (_) { /* Se queda la inicial o la miniatura. */ }
    },
    hd: new Map(),
    getHd(user, send) {
      const key = user.username.toLowerCase();
      if (!ui.hd.has(key)) {
        const task = send("GET_PHOTO", { id: user.id || "", username: user.username }).then((response) => response.photo);
        ui.hd.set(key, task);
        task.catch(() => ui.hd.delete(key)); // Un fallo se puede reintentar.
      }
      return ui.hd.get(key);
    },
    // Visor: enseña la miniatura al instante y la sustituye por la HD cuando llega.
    async viewPhoto(user, send) {
      const box = document.getElementById("photoBig"), note = document.getElementById("photoNote"), open = document.getElementById("photoOpen");
      document.getElementById("photoName").textContent = `@${user.username}`;
      document.getElementById("photoProfile").onclick = () => chrome.tabs.create({ url: `https://www.instagram.com/${encodeURIComponent(user.username)}/` });
      note.textContent = ui.t("photoLoading"); open.disabled = true;
      box.classList.add("loading");
      ui.fillAvatar(box, user.username, user.photo);
      const token = box.dataset.photo;
      document.getElementById("photoSheet").showModal();
      let message = "";
      try {
        const src = await ui.getHd(user, send);
        await ui.swapPhoto(box, src, token);
        if (box.dataset.photo !== token) return;
        open.disabled = false; open.onclick = () => chrome.tabs.create({ url: src });
      } catch (err) {
        if (box.dataset.photo !== token) return;
        const key = `err_${err.code}`;
        message = ui.t(ui.t(key) === key ? "err_no_photo" : key);
      }
      box.classList.remove("loading");
      note.textContent = message;
    },
  };
  root.UI = ui;
})(globalThis);
