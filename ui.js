// Баптаулар, тіл, тақырып, файл таңдау. script.js өзгертілмейді.
(() => {
  const root = document.documentElement;
  const read = (key, fallback) => {
    try { return localStorage.getItem(`rs24o-${key}`) || fallback; } catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem(`rs24o-${key}`, value); } catch { /* жеке режим */ }
  };
  const settings = {
    lang: read("lang", "kk"),
    theme: read("theme", "light"),
    snow: read("snow", "on"),
    motion: read("motion", matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on"),
  };

  // "қазақша мәтін": ["русский", "english"]
  const words = {
    "Біздің топ": ["Наша группа", "Our group"],
    "Ортақ фото": ["Общие фото", "Shared photos"],
    "Баптаулар": ["Настройки", "Settings"],
    "Жаңа жыл.|Бір топ.|Бір арман.": ["Новый год.|Одна группа.|Одна мечта.", "New year.|One group.|One dream."],
    "RS 24o тобының мерекелік бетіне қош келдің! Бірлігіміз — ең үлкен сыйлық.": ["Добро пожаловать на праздничную страницу группы RS 24o! Наше единство — самый большой подарок.", "Welcome to the holiday page of RS 24o! Our unity is the biggest gift."],
    "Топпен танысу": ["Познакомиться", "Meet the group"],
    "топ мүшесі": ["участников", "members"],
    "Аноним": ["Анонимные", "Anonymous"],
    "пікірлер": ["комментарии", "comments"],
    "естелік тақтасы": ["доска воспоминаний", "memory board"],
    "Куратор": ["Куратор", "Curator"],
    "RS 24o · КУРАТОР": ["RS 24o · КУРАТОР", "RS 24o · CURATOR"],
    "Біздің куратор": ["Наш куратор", "Our curator"],
    "Топ мүшелері": ["Участники", "Members"],
    "Әр есімді басып, жақынырақ": ["Нажмите на имя, чтобы", "Tap a name to get"],
    "танысып көріңіз.": ["познакомиться ближе.", "to know them better."],
    "Профильді көру": ["Открыть профиль", "View profile"],
    "Фотоңды қос та, ортақ": ["Добавь фото и поделись", "Add a photo and share"],
    "естелігімізбен бөліс.": ["общим воспоминанием.", "a memory with us."],
    "Өз фотоңды ортақ тақтаға қос": ["Добавь своё фото на общую доску", "Add your photo to the board"],
    "JPG, PNG немесе WebP · сапасы сақталады · 8 МБ-қа дейін.": ["JPG, PNG или WebP · качество сохраняется · до 8 МБ.", "JPG, PNG or WebP · full quality · up to 8 MB."],
    "Фото жүктеу": ["Загрузить фото", "Upload photo"],
    "Автор көрсетілмейді. Басқа адамдар түскен фотоны жүктемес бұрын олардың рұқсатын ал.": ["Автор не указывается. Если на фото другие люди, сначала спроси их разрешения.", "No author is shown. Ask people in the photo before uploading it."],
    "Ортақ фотолар жүктеліп жатыр...": ["Фото загружаются...", "Loading photos..."],
    "Тағы фотоларды көрсету": ["Показать ещё фото", "Show more photos"],
    "Тақта әзірге бос": ["Доска пока пустая", "The board is empty"],
    "Алғашқы фотоны сен жүктей аласың.": ["Загрузи первое фото.", "Upload the first photo."],
    "Әзірше фото жоқ. Бірінші фотоны ортақ тақтаға жүкте!": ["Фото пока нет. Загрузи первое!", "No photos yet. Upload the first one!"],
    "Ортақ естелік": ["Воспоминание", "Memory"],
    "Фото ортақ тақтаға қосылды.": ["Фото добавлено.", "Photo added."],
    "Түпнұсқа фото мен алдын ала көрініс жүктеліп жатыр...": ["Фото загружается...", "Uploading photo..."],
    "Түпнұсқа фото жүктеліп жатыр...": ["Фото открывается...", "Opening photo..."],
    "RS 24o · ОРТАҚ ЕСТЕЛІК": ["RS 24o · ОБЩЕЕ ВОСПОМИНАНИЕ", "RS 24o · SHARED MEMORY"],
    "Фотоны жүктеп алу": ["Скачать фото", "Download photo"],
    "Фото өшіріліп жатыр...": ["Фото удаляется...", "Deleting photo..."],
    "Фото ортақ тақтадан өшірілді.": ["Фото удалено.", "Photo deleted."],
    "Бірге жасаған естеліктерімізге.": ["Нашим общим воспоминаниям.", "To the memories we made together."],
    "RS 24o · ТОП МҮШЕСІ": ["RS 24o · УЧАСТНИК ГРУППЫ", "RS 24o · GROUP MEMBER"],
    "Топ мүшесі": ["Участник группы", "Group member"],
    "ӨЗІ ТУРАЛЫ": ["О СЕБЕ", "ABOUT"],
    "ҚЫЗЫҒУШЫЛЫҚТАРЫ": ["ИНТЕРЕСЫ", "INTERESTS"],
    "Пікірлер": ["Комментарии", "Comments"],
    "Пікірлер барлығына көрінеді, автордың аты көрсетілмейді.": ["Комментарии видны всем, имя автора не показывается.", "Everyone can see comments; authors are not shown."],
    "Осы адамға пікір қалдыру": ["Оставить комментарий", "Leave a comment"],
    "Ойыңды осында жаз...": ["Напиши здесь...", "Write here..."],
    "Аноним пікір қалдыру": ["Отправить анонимно", "Post anonymously"],
    "Пікірлер жүктелуде...": ["Комментарии загружаются...", "Loading comments..."],
    "Пікір жіберіліп жатыр...": ["Отправляется...", "Sending..."],
    "Әзірге пікір жоқ. Бірінші болып пікір қалдыр!": ["Комментариев пока нет. Будь первым!", "No comments yet. Be the first!"],
    "Жаңа ғана": ["Только что", "Just now"],
    "Бұл профильді топ мүшесі туралы ақпаратпен толықтырыңыз.": ["Дополните профиль информацией об участнике.", "Add information about this member."],
    "Жабу": ["Закрыть", "Close"],
    "RS 24o · ЖЕКЕ ӘКІМШІ МӘЗІРІ": ["RS 24o · МЕНЮ АДМИНА", "RS 24o · ADMIN MENU"],
    "Әкімші кіруі": ["Вход для админа", "Admin sign in"],
    "Құпиясөз серверде хэш түрінде тексеріледі. Оны ешкімге жібермеңіз.": ["Пароль проверяется на сервере в виде хэша. Никому его не отправляйте.", "The password is checked on the server as a hash. Never share it."],
    "Әкімші құпиясөзі": ["Пароль админа", "Admin password"],
    "Әкімші мәзірін ашу": ["Открыть меню админа", "Open admin menu"],
    "RS белгішесі": ["Значок RS", "RS icon"],
    "Сайттың дөңгелек белгішесіне өз фотоңды қой.": ["Поставь своё фото на круглый значок сайта.", "Put your photo on the site's round icon."],
    "Белгіше фотосын таңда": ["Фото для значка", "Icon photo"],
    "Белгішені сақтау": ["Сохранить значок", "Save icon"],
    "Бастапқы RS-ке қайтару": ["Вернуть RS", "Restore RS"],
    "Өзгертетін адамды таңда": ["Кого изменить", "Choose a person"],
    "Адамды таңда...": ["Выберите...", "Select..."],
    "+ Жаңа адам қосу": ["+ Добавить человека", "+ Add person"],
    "Аты": ["Имя", "Name"],
    "Рөлі": ["Роль", "Role"],
    "Қысқаша мәлімет": ["О человеке", "Short bio"],
    "Қызығушылықтары (үтірмен бөліп жаз)": ["Интересы (через запятую)", "Interests (comma separated)"],
    "Аватарға фото": ["Фото на аватар", "Avatar photo"],
    "Фотоны алып тастау": ["Убрать фото", "Remove photo"],
    "Сақтау": ["Сохранить", "Save"],
    "Адамды қосу": ["Добавить", "Add"],
    "Өзгерісті сақтау": ["Сохранить изменения", "Save changes"],
    "Адамды өшіру": ["Удалить человека", "Delete person"],
    "Әкімші режимін жабу": ["Выйти из режима админа", "Exit admin mode"],
    "Әкімші режимі қосылды.": ["Режим админа включён.", "Admin mode is on."],
    "Әкімші режимі қосулы.": ["Режим админа включён.", "Admin mode is on."],
    "Әкімші режимі жабылды.": ["Режим админа выключен.", "Admin mode is off."],
    "Құпиясөз тексеріліп жатыр...": ["Проверка пароля...", "Checking password..."],
    "Құпиясөз қате немесе уақытша бұғатталған.": ["Пароль неверный или вход временно заблокирован.", "Wrong password or temporarily locked."],
    "Өзгерту": ["Изменить", "Edit"],
    "Өшіру": ["Удалить", "Delete"],
    "Пікірді өзгерту:": ["Изменить комментарий:", "Edit comment:"],
    "Бұл пікірді өшіргің келе ме?": ["Удалить этот комментарий?", "Delete this comment?"],
    "Бұл фотоны ортақ тақтадан өшіресің бе?": ["Удалить это фото?", "Delete this photo?"],
    "Supabase-ке қосылмады. Project URL мен интернет байланысын тексеріңіз.": ["Нет связи с базой. Проверьте интернет.", "Cannot reach the database. Check your connection."],
    "Тіл": ["Язык", "Language"],
    "Тақырып": ["Тема", "Theme"],
    "Ашық": ["Светлая", "Light"],
    "Қараңғы": ["Тёмная", "Dark"],
    "Қар жаусын": ["Снег", "Snow"],
    "Анимациялар": ["Анимации", "Animations"],
    "Мерекелік салют": ["Праздничный салют", "Confetti"],
    "🎉 Мерекелік салют": ["🎉 Праздничный салют", "🎉 Confetti"],
    "🔐 Әкімші панелі": ["🔐 Админ-панель", "🔐 Admin panel"],
    "Фото таңдау": ["Выбрать фото", "Choose photo"],
    "JPG, PNG немесе WebP · 50 МБ-қа дейін.": ["JPG, PNG или WebP · до 50 МБ.", "JPG, PNG or WebP · up to 50 MB."],
    "Жүктеу": ["Загрузить", "Upload"],
    "Жүктеп алу": ["Скачать", "Download"],
    "Жүктеліп жатыр...": ["Загрузка...", "Loading..."],
    "Файл жүктеліп жатыр...": ["Файл загружается...", "Uploading file..."],
    "Файл ортақ тақтаға қосылды.": ["Файл добавлен.", "File added."],
    "Файл 50 МБ-тан аспасын.": ["Файл должен быть не больше 50 МБ.", "The file must be 50 MB or smaller."],
    "Тек JPG, PNG немесе WebP жүктеуге болады.": ["Можно загрузить только JPG, PNG или WebP.", "Only JPG, PNG or WebP."],
    "Басқа реакция": ["Другая реакция", "More reactions"],
    "Эмодзи тізімі ашылмады.": ["Не открылся список эмодзи.", "Could not open the emoji list."],
    "Бір фотоға ең көбі 10 реакция қоюға болады.": ["Можно поставить не больше 10 реакций на фото.", "Up to 10 reactions per photo."],
    "Реакция жіберілмеді.": ["Реакция не отправилась.", "Reaction failed."],
    "Файл таңдалмаған": ["Файл не выбран", "No file chosen"],
  };
  const column = () => ({ ru: 0, en: 1 })[settings.lang];
  const translate = (text) => {
    const i = column();
    if (i === undefined) return text;
    if (words[text]) return words[text][i];
    let m;
    if ((m = text.match(/^(\d+) пікір$/))) return [`Комментариев: ${m[1]}`, `Comments: ${m[1]}`][i];
    if ((m = text.match(/^(\d+) фото ортақ тақтада\.$/))) return [`Фото на доске: ${m[1]}`, `Photos on the board: ${m[1]}`][i];
    if ((m = text.match(/^(.+) адамын және оның пікірлерін өшіресің бе\?$/))) return [`Удалить участника ${m[1]} и комментарии о нём?`, `Delete ${m[1]} and their comments?`][i];
    return text;
  };

  // То, что написали люди, не переводится
  const userContent = ".comment-text, .curator-name, .member-name, #dialog-name, .dialog-bio, .interest-chip, textarea, script, #page-title, #countdown, option:not([value=''])";
  const originals = new WeakMap();
  function translateNode(node) {
    if (node.parentElement?.closest(userContent)) return;
    let entry = originals.get(node);
    if (!entry || node.nodeValue !== entry.shown) entry = { source: node.nodeValue };
    const trimmed = entry.source.trim();
    entry.shown = trimmed ? entry.source.replace(trimmed, () => translate(trimmed)) : entry.source;
    originals.set(node, entry);
    if (node.nodeValue !== entry.shown) node.nodeValue = entry.shown;
  }
  function translateTree(start) {
    if (start.nodeType === Node.TEXT_NODE) return translateNode(start);
    const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateNode(walker.currentNode);
  }
  const attributes = [...document.querySelectorAll("[placeholder], [title], [aria-label]")].flatMap((el) =>
    ["placeholder", "title", "aria-label"].filter((a) => el.hasAttribute(a)).map((a) => [el, a, el.getAttribute(a)]));

  // Печатающийся заголовок и отсчёт до Нового года
  const title = document.querySelector("#page-title");
  function typeTitle(start) {
    const source = "Жаңа жыл.|Бір топ.|Бір арман.";
    const lines = translate(source).split("|");
    title.setAttribute("aria-label", lines.join(" "));
    let delay = start;
    title.replaceChildren(...lines.map((line) => {
      const row = document.createElement("span");
      row.setAttribute("aria-hidden", "true");
      row.style.display = "block";
      line.split(" ").forEach((text, i) => {
        const word = document.createElement("span");
        word.className = "word";
        for (const letter of text) {
          const char = document.createElement("span");
          char.className = "char";
          char.textContent = letter;
          char.style.animationDelay = `${(delay += 0.08)}s`;
          word.append(char);
        }
        row.append(i ? " " : "", word);
      });
      return row;
    }));
  }
  const countdown = document.querySelector("#countdown");
  countdown.setAttribute("role", "timer");
  function showCountdown() {
    const left = new Date(new Date().getFullYear() + 1, 0, 1) - new Date();
    const lang = settings.lang;
    const now = new Date();
    // 1 қаңтарда ғана құттықтау, қалған уақытта нақты санақ
    if (now.getMonth() === 0 && now.getDate() <= 3) {
      countdown.textContent = { kk: "🎄 Жаңа жылың құтты болсын!", ru: "🎄 С Новым годом!", en: "🎄 Happy New Year!" }[lang];
      return;
    }
    const total = Math.max(0, Math.floor(left / 1000));
    const d = Math.floor(total / 86400);
    const h = String(Math.floor((total % 86400) / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    const units = { kk: ["күн", "сағ", "мин", "сек"], ru: ["дн", "ч", "мин", "с"], en: ["d", "h", "m", "s"] }[lang];
    const head = { kk: "Жаңа жылға дейін", ru: "До Нового года", en: "Until New Year" }[lang];
    countdown.textContent = `🎄 ${head}: ${d} ${units[0]} ${h} ${units[1]} ${m} ${units[2]} ${s} ${units[3]}`;
  }
  setInterval(showCountdown, 1000);

  // Красивый выбор файла
  const native = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  const pickers = [...document.querySelectorAll('input[type="file"]')].map((input) => {
    const picker = document.createElement("label");
    picker.className = "file-picker";
    const button = document.createElement("span");
    button.className = "file-button";
    const name = document.createElement("span");
    name.className = "file-name";
    input.before(picker);
    picker.append(input, button, name);
    const update = () => {
      button.textContent = `📷 ${translate("Фото таңдау")}`;
      name.textContent = input.files[0]?.name || translate("Файл таңдалмаған");
    };
    input.addEventListener("change", update);
    input.form?.addEventListener("reset", () => setTimeout(update));
    // script.js очищает поле через value = ""
    Object.defineProperty(input, "value", {
      get: () => native.get.call(input),
      set: (value) => { native.set.call(input, value); update(); },
    });
    return update;
  });

  function apply() {
    root.lang = settings.lang;
    root.dataset.theme = settings.theme;
    root.classList.toggle("no-snow", settings.snow === "off");
    root.classList.toggle("no-motion", settings.motion === "off");
    translateTree(document.body);
    attributes.forEach(([el, a, source]) => el.setAttribute(a, translate(source)));
    pickers.forEach((update) => update());
    showCountdown();
    document.querySelectorAll(".segmented").forEach((group) => {
      group.querySelectorAll("button").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.value === settings[group.dataset.setting]));
      });
    });
    document.querySelector("#setting-snow").checked = settings.snow === "on";
    document.querySelector("#setting-motion").checked = settings.motion === "on";
  }
  const set = (key, value) => {
    settings[key] = value;
    save(key, value);
    apply();
    if (key === "lang") typeTitle(0);
  };

  new MutationObserver((changes) => changes.forEach((change) => {
    if (change.type === "characterData") translateNode(change.target);
    else change.addedNodes.forEach(translateTree);
  })).observe(document.body, { childList: true, characterData: true, subtree: true });
  for (const method of ["confirm", "prompt"]) {
    const original = window[method].bind(window);
    window[method] = (message, ...rest) => original(translate(message), ...rest);
  }

  const dialog = document.querySelector("#settings-dialog");
  document.querySelector("#settings-toggle").addEventListener("click", () => dialog.showModal());
  document.querySelector("#settings-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  // сначала закрываем настройки, потом script.js открывает админ-панель
  dialog.addEventListener("click", (event) => { if (event.target.closest("#admin-toggle")) dialog.close(); }, true);
  document.querySelectorAll(".segmented button").forEach((button) => {
    button.addEventListener("click", () => set(button.parentElement.dataset.setting, button.dataset.value));
  });
  document.querySelector("#setting-snow").addEventListener("change", (e) => set("snow", e.target.checked ? "on" : "off"));
  document.querySelector("#setting-motion").addEventListener("change", (e) => set("motion", e.target.checked ? "on" : "off"));
  document.querySelector("#confetti-button").addEventListener("click", () => {
    dialog.close();
    const colors = ["#ff5c8a", "#ffc53d", "#2fb8a6", "#7a62d3", "#4cc3d9"];
    for (let i = 0; i < 90; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      document.body.append(piece);
      piece.animate(
        [{ transform: "translateY(0) rotate(0)" }, { transform: `translate(${Math.random() * 160 - 80}px, 110vh) rotate(${Math.random() * 900}deg)` }],
        { duration: 2200 + Math.random() * 1800, delay: Math.random() * 500, fill: "both" },
      ).onfinish = () => piece.remove();
    }
  });

  apply();
  typeTitle(1.4);
})();
