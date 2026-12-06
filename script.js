const defaultMembers = [
  { id: "aizere", name: "Айзере", role: "Топ мүшесі", bio: "Бұл профильді Айзеренің қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "dako", name: "Дако", role: "Топ мүшесі", bio: "Бұл профильді Даконың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "nurbakyt", name: "Нурбакыт", role: "Топ мүшесі", bio: "Бұл профильді Нурбакыттың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "ayagoz", name: "Аягоз", role: "Топ мүшесі", bio: "Бұл профильді Аягоздың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "dakosh", name: "Дакош", role: "Топ мүшесі", bio: "Бұл профильді Дакоштың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "didar", name: "Дидар", role: "Топ мүшесі", bio: "Бұл профильді Дидардың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "damir", name: "Дамир", role: "Топ мүшесі", bio: "Бұл профильді Дамирдің қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "madi", name: "Мади", role: "Топ мүшесі", bio: "Бұл профильді Мадидің қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "aiym", name: "Айым", role: "Топ мүшесі", bio: "Бұл профильді Айымның қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { id: "alfiya", name: "Альфия", role: "Топ мүшесі", bio: "Бұл профильді Альфияның қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
];
let members = defaultMembers.map((member) => ({ ...member, avatarDataUrl: null }));
const defaultCurator = { id: "curator", name: "Куанышбаева Фариза", role: "Куратор", bio: "", interests: [], avatarDataUrl: null };
let curator = { ...defaultCurator };
const findMember = (id) => (id === curator.id ? curator : members.find((member) => member.id === id));
const curatorCard = document.querySelector("#curator-card");

const memberGrid = document.querySelector("#member-grid");
const groupMemberCount = document.querySelector("#group-member-count");
const dialog = document.querySelector("#member-dialog");
const dialogAvatar = document.querySelector("#dialog-avatar");
const dialogAvatarInitial = document.querySelector("#dialog-avatar-initial");
const dialogAvatarPhoto = document.querySelector("#dialog-avatar-photo");
const dialogName = document.querySelector("#dialog-name");
const dialogRole = document.querySelector("#dialog-role");
const dialogBio = document.querySelector("#dialog-bio");
const dialogInterests = document.querySelector("#dialog-interests");
const commentStatus = document.querySelector("#comment-status");
const commentList = document.querySelector("#comment-list");
const commentForm = document.querySelector("#comment-form");
const commentInput = document.querySelector("#comment-input");
const commentCount = document.querySelector("#comment-count");
const commentSubmit = document.querySelector("#comment-submit");
const adminToggle = document.querySelector("#admin-toggle");
const adminDialog = document.querySelector("#admin-dialog");
const adminClose = document.querySelector("#admin-close");
const adminLoginForm = document.querySelector("#admin-login-form");
const adminPasswordInput = document.querySelector("#admin-password");
const adminLoginSubmit = document.querySelector("#admin-login-submit");
const adminStatus = document.querySelector("#admin-status");
const adminLogoForm = document.querySelector("#admin-logo-form");
const adminLogoInput = document.querySelector("#admin-logo-input");
const adminLogoPreview = document.querySelector("#admin-logo-preview");
const adminLogoFallback = document.querySelector("#admin-logo-fallback");
const adminLogoReset = document.querySelector("#admin-logo-reset");
const adminLogoSave = document.querySelector("#admin-logo-save");
const brandMarks = document.querySelectorAll(".brand-mark");
const artCore = document.querySelector("#site-art-core");
const artLogoFallback = document.querySelector("#site-art-logo-fallback");
const artLogoPhoto = document.querySelector("#site-art-logo-photo");
const adminLock = document.querySelector("#admin-lock");
const adminPanel = document.querySelector("#admin-panel");
const adminMemberSelect = document.querySelector("#admin-member-select");
const adminAddMember = document.querySelector("#admin-add-member");
const adminMemberForm = document.querySelector("#admin-member-form");
const adminMemberName = document.querySelector("#admin-member-name");
const adminMemberRole = document.querySelector("#admin-member-role");
const adminMemberBio = document.querySelector("#admin-member-bio");
const adminMemberInterests = document.querySelector("#admin-member-interests");
const adminMemberPhoto = document.querySelector("#admin-member-photo");
const adminPhotoPreview = document.querySelector("#admin-photo-preview");
const adminRemovePhoto = document.querySelector("#admin-remove-photo");
const adminMemberSave = document.querySelector("#admin-member-save");
const adminMemberDelete = document.querySelector("#admin-member-delete");
const photoUploadForm = document.querySelector("#photo-upload-form");
const photoUploadInput = document.querySelector("#photo-upload-input");
const photoUploadSubmit = document.querySelector("#photo-upload-submit");
const photoStatus = document.querySelector("#photo-status");
const photoGrid = document.querySelector("#photo-grid");
const photoLoadMore = document.querySelector("#photo-load-more");
const photoViewer = document.querySelector("#photo-viewer");
const photoViewerClose = document.querySelector("#photo-viewer-close");
const photoViewerTitle = document.querySelector("#photo-viewer-title");
const photoViewerStatus = document.querySelector("#photo-viewer-status");
const photoViewerImage = document.querySelector("#photo-viewer-image");
const photoViewerDate = document.querySelector("#photo-viewer-date");
const photoDownload = document.querySelector("#photo-download");

let activeMember = null;
let commentsRequestId = 0;
let photoRequestId = 0;
let photoViewerRequestId = 0;
let sharedPhotos = [];
let sharedPhotosHasMore = false;
let currentComments = [];
let adminPassword = null;
let editingMemberId = null;
let selectedAvatarDataUrl = null;
let avatarSelectionToken = 0;
let savedSiteLogoDataUrl = null;
let selectedSiteLogoDataUrl = null;
let logoSelectionToken = 0;
const sharedPhotoPageSize = 24;
const sharedMediaMaxBytes = 50 * 1024 * 1024;
const sharedMediaTypes = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
};
const reactionEmojis = ["❤️", "😂", "🔥"]; // әрқашан көрінетіндер
const sharedPhotoPreviewMaxLength = 180000;
const scrollRevealObserver = "IntersectionObserver" in window
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" })
  : null;

function revealOnScroll(element) {
  if (!scrollRevealObserver) {
    element.classList.add("is-visible");
    return;
  }
  element.classList.add("scroll-reveal");
  scrollRevealObserver.observe(element);
}

function getSupabaseConfig() {
  const config = window.RS24O_SUPABASE_CONFIG;
  if (!config?.url?.startsWith("https://") || !config?.publishableKey) return null;
  return {
    url: config.url.replace(/\/+$/, ""),
    publishableKey: config.publishableKey,
  };
}

let supabaseClientPromise = null;

async function getSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) return null;
  if (!supabaseClientPromise) {
    supabaseClientPromise = import("https://esm.sh/@supabase/supabase-js@2")
      .then(({ createClient }) => createClient(config.url, config.publishableKey, {
        auth: {
          autoRefreshToken: false,
          detectSessionInUrl: false,
          persistSession: false,
        },
      }))
      .catch((error) => {
        supabaseClientPromise = null;
        throw error;
      });
  }
  return supabaseClientPromise;
}

function setCommentStatus(message, state = "") {
  commentStatus.textContent = message;
  commentStatus.className = `comment-status${state ? ` ${state}` : ""}`;
}

function setAdminStatus(message, state = "") {
  adminStatus.textContent = message;
  adminStatus.className = `comment-status${state ? ` ${state}` : ""}`;
}

function getSupabaseErrorMessage(error) {
  const code = String(error?.code || "");
  const message = String(error?.message || "").toLowerCase();
  if (error?.status === 401 || error?.status === 403 || code === "42501" || message.includes("permission")) {
    return "Supabase кілтін және кесте саясатын тексеріңіз. SUPABASE_SETUP.md нұсқаулығын қараңыз.";
  }
  if (error?.status === 404 || code === "42P01" || code === "PGRST205") {
    return "Supabase кестесі табылмады. SUPABASE_SETUP.md ішіндегі SQL сұрауын орындаңыз.";
  }
  return "Supabase-ке қосылмады. Project URL мен интернет байланысын тексеріңіз.";
}

function getAdminErrorMessage(error) {
  const code = String(error?.code || "");
  if (code === "42501") return "Құпиясөз қате немесе уақытша бұғатталған.";
  if (code === "22023") return "Адам мәліметі немесе фото өлшемі жарамсыз.";
  if (code === "23505") return "Бұл адам бұрыннан бар. Тізімнен таңдаңыз.";
  if (code === "P0002") return "Адам, пікір немесе фото табылмады. Бетті жаңартып көріңіз.";
  if (code === "PGRST202" || code === "42883") {
    return "Әкімші функциялары табылмады. Supabase-тағы жаңартылған SQL сұрауын орындаңыз.";
  }
  if (code === "PGRST205" || code === "42P01") {
    return "Supabase кестесі табылмады. Supabase-тағы жаңартылған SQL сұрауын орындаңыз.";
  }
  return "Әкімші әрекеті орындалмады. Интернет байланысын тексеріп, қайталап көріңіз.";
}

function getPhotoErrorMessage(error) {
  const code = String(error?.code || "");
  if (code === "22023" || code === "23514") {
    return "Фото көлемі тым үлкен немесе пішімі жарамсыз. Басқа фото таңда.";
  }
  return getSupabaseErrorMessage(error);
}

function mapMemberRow(row) {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    bio: row.bio,
    interests: Array.isArray(row.interests) ? row.interests : [],
    avatarDataUrl: row.avatar_data_url || null,
  };
}

function renderCurator() {
  curatorCard.querySelector(".curator-name").textContent = curator.name;
  curatorCard.querySelector(".curator-initial").textContent = curator.name.charAt(0);
  const photo = curatorCard.querySelector(".curator-photo");
  photo.hidden = !curator.avatarDataUrl;
  if (curator.avatarDataUrl) photo.src = curator.avatarDataUrl;
  else photo.removeAttribute("src");
}

curatorCard.addEventListener("click", () => {
  activeMember = curator;
  renderMemberDetails(curator, 0);
  dialog.showModal();
  void loadComments(curator);
});

function renderMemberDetails(member, index) {
  const isCurator = member.id === "curator";
  dialog.classList.toggle("is-curator", isCurator);
  dialog.querySelector(".profile-heading .dialog-kicker").textContent = isCurator ? "RS 24o · КУРАТОР" : "RS 24o · ТОП МҮШЕСІ";
  dialogAvatar.className = `dialog-avatar tone-${index % 5}`;
  dialogAvatarInitial.textContent = member.name.charAt(0);
  dialogAvatarPhoto.hidden = !member.avatarDataUrl;
  if (member.avatarDataUrl) dialogAvatarPhoto.src = member.avatarDataUrl;
  else dialogAvatarPhoto.removeAttribute("src");
  dialogName.textContent = member.name;
  dialogRole.textContent = member.role;
  dialogBio.textContent = member.bio || "Бұл профильге қысқаша мәлімет әлі қосылмаған.";
  dialogInterests.replaceChildren();
  member.interests.forEach((interest) => {
    const chip = document.createElement("span");
    chip.className = "interest-chip";
    chip.textContent = interest;
    dialogInterests.append(chip);
  });
}

function renderMemberCards() {
  memberGrid.replaceChildren();
  groupMemberCount.textContent = String(members.length);
  members.forEach((member, index) => {
    const card = document.createElement("button");
    card.className = "member-card";
    revealOnScroll(card);
    card.type = "button";
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `${member.name} профілін ашу`);

    const top = document.createElement("span");
    top.className = "card-top";
    const avatar = document.createElement("span");
    avatar.className = "member-avatar";
    avatar.setAttribute("aria-hidden", "true");
    const initial = document.createElement("span");
    initial.className = "avatar-initial";
    initial.textContent = member.name.charAt(0);
    const photo = document.createElement("img");
    photo.className = "avatar-photo";
    photo.alt = "";
    photo.hidden = !member.avatarDataUrl;
    if (member.avatarDataUrl) photo.src = member.avatarDataUrl;
    avatar.append(initial, photo);

    const memberIndex = document.createElement("span");
    memberIndex.className = "member-index";
    memberIndex.textContent = String(index + 1).padStart(2, "0");
    top.append(avatar, memberIndex);

    const name = document.createElement("span");
    name.className = "member-name";
    name.textContent = member.name;
    const caption = document.createElement("span");
    caption.className = "member-caption";
    caption.textContent = "Профильді көру";
    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    card.append(top, name, caption, arrow);

    card.addEventListener("click", () => {
      activeMember = member;
      renderMemberDetails(member, index);
      dialog.showModal();
      void loadComments(member);
    });
    memberGrid.append(card);
  });
}

async function loadMembers(reportErrors = false) {
  try {
    const client = await getSupabaseClient();
    if (!client) return false;
    const { data: rows, error } = await client
      .from("group_members")
      .select("id, name, role, bio, interests, avatar_data_url, sort_order, created_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw error;

    const mapped = rows.map(mapMemberRow);
    curator = mapped.find((member) => member.id === "curator") || { ...defaultCurator };
    members = mapped.filter((member) => member.id !== "curator");
    renderMemberCards();
    renderCurator();
    if (activeMember) {
      const updatedMember = findMember(activeMember.id);
      if (!updatedMember) {
        activeMember = null;
        if (dialog.open) dialog.close();
      } else {
        activeMember = updatedMember;
        renderMemberDetails(updatedMember, Math.max(0, members.indexOf(updatedMember)));
      }
    }
    return true;
  } catch (error) {
    console.error("Could not load group members.", error);
    if (reportErrors) setAdminStatus(getAdminErrorMessage(error), "error");
    return false;
  }
}

function populateAdminMemberSelect(selectedId = "") {
  adminMemberSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Адамды таңда...";
  adminMemberSelect.append(placeholder);
  [...members, curator].forEach((member) => {
    const option = document.createElement("option");
    option.value = member.id;
    option.textContent = member.name;
    adminMemberSelect.append(option);
  });
  adminMemberSelect.value = selectedId;
}

function setAdminPhotoPreview(dataUrl) {
  selectedAvatarDataUrl = dataUrl || null;
  adminPhotoPreview.hidden = !selectedAvatarDataUrl;
  if (selectedAvatarDataUrl) adminPhotoPreview.src = selectedAvatarDataUrl;
  else adminPhotoPreview.removeAttribute("src");
  adminRemovePhoto.hidden = !selectedAvatarDataUrl;
}

function resetAdminMemberForm() {
  editingMemberId = null;
  avatarSelectionToken += 1;
  adminMemberForm.reset();
  adminMemberRole.value = "Топ мүшесі";
  adminMemberSelect.value = "";
  adminMemberDelete.hidden = true;
  adminMemberSave.textContent = "Адамды қосу";
  setAdminPhotoPreview(null);
}

function fillAdminMemberForm(member) {
  editingMemberId = member.id;
  avatarSelectionToken += 1;
  adminMemberPhoto.value = "";
  adminMemberSelect.value = member.id;
  adminMemberName.value = member.name;
  adminMemberRole.value = member.role;
  adminMemberBio.value = member.bio;
  adminMemberInterests.value = member.interests.join(", ");
  adminMemberDelete.hidden = member.id === "curator";
  adminMemberSave.textContent = "Өзгерісті сақтау";
  setAdminPhotoPreview(member.avatarDataUrl);
}

function createMemberId() {
  const randomPart = window.crypto?.randomUUID
    ? window.crypto.randomUUID().replace(/-/g, "")
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  return `member-${randomPart}`;
}

async function compressPhoto(file, { maxDimension, maxLength, qualities, oversizedMessage, maxBytes = 8 * 1024 * 1024 }) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Фото JPG, PNG немесе WebP болуы керек.");
  }
  if (file.size > maxBytes) {
    throw new Error("Файл көлемі тым үлкен.");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("Фотоны ашу мүмкін болмады."));
      image.src = objectUrl;
    });
    if (image.naturalWidth * image.naturalHeight > 110000000) {
      throw new Error("Фотоның өлшемі тым үлкен. Басқа фото таңда.");
    }

    const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Фотоны өңдеу мүмкін болмады.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of qualities) {
      const dataUrl = canvas.toDataURL("image/jpeg", quality);
      if (dataUrl.length <= maxLength) return dataUrl;
    }
    throw new Error(oversizedMessage);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function compressMemberPhoto(file) {
  return compressPhoto(file, {
    maxDimension: 512,
    maxLength: 350000,
    qualities: [0.82, 0.68, 0.54, 0.4],
    oversizedMessage: "Бұл фотоны кішірейту мүмкін болмады. Басқа фото таңдаңыз.",
  });
}

function renderSiteLogo(dataUrl) {
  brandMarks.forEach((mark) => {
    mark.replaceChildren();
    mark.classList.toggle("has-logo", Boolean(dataUrl));
    if (!dataUrl) {
      mark.textContent = "rs";
      return;
    }
    const image = document.createElement("img");
    image.src = dataUrl;
    image.alt = "";
    mark.append(image);
  });
  artCore.classList.toggle("has-logo", Boolean(dataUrl));
  artLogoFallback.hidden = Boolean(dataUrl);
  artLogoPhoto.hidden = !dataUrl;
  if (dataUrl) artLogoPhoto.src = dataUrl;
  else artLogoPhoto.removeAttribute("src");
}

function setAdminLogoPreview(dataUrl) {
  selectedSiteLogoDataUrl = dataUrl || null;
  adminLogoPreview.hidden = !selectedSiteLogoDataUrl;
  adminLogoFallback.hidden = Boolean(selectedSiteLogoDataUrl);
  if (selectedSiteLogoDataUrl) adminLogoPreview.src = selectedSiteLogoDataUrl;
  else adminLogoPreview.removeAttribute("src");
  adminLogoReset.hidden = !selectedSiteLogoDataUrl;
}

async function loadSiteLogo() {
  try {
    const client = await getSupabaseClient();
    if (!client) return false;
    const { data, error } = await client
      .from("site_settings")
      .select("logo_data_url")
      .eq("singleton", true)
      .maybeSingle();
    if (error) throw error;

    savedSiteLogoDataUrl = data?.logo_data_url || null;
    renderSiteLogo(savedSiteLogoDataUrl);
    setAdminLogoPreview(savedSiteLogoDataUrl);
    return true;
  } catch (error) {
    console.error("Could not load the site logo.", error);
    return false;
  }
}

function compressSharedPhotoPreview(file) {
  return compressPhoto(file, {
    maxDimension: 800,
    maxBytes: sharedMediaMaxBytes,
    maxLength: sharedPhotoPreviewMaxLength,
    qualities: [0.78, 0.64, 0.5, 0.38, 0.28],
    oversizedMessage: "Фотоның алдын ала көрінісін дайындау мүмкін болмады.",
  });
}

function showStoredMedia(client, photo) {
  const bucket = client.storage.from("media");
  const url = bucket.getPublicUrl(photo.media_path).data.publicUrl;
  photoViewerImage.src = url;
  photoViewerImage.hidden = false;
  photoViewerStatus.hidden = true;
  photoDownload.href = bucket.getPublicUrl(photo.media_path, { download: true }).data.publicUrl;
  photoDownload.hidden = false;
}

function getDeviceId() {
  try {
    let id = localStorage.getItem("rs24o-device");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("rs24o-device", id);
    }
    return id;
  } catch {
    getDeviceId.fallback ||= crypto.randomUUID();
    return getDeviceId.fallback;
  }
}

// Барлық эмодзи: кітапхана тек ➕ басылғанда жүктеледі
const emojiLibrary = "https://cdn.jsdelivr.net/npm/emoji-picker-element@1.29.1";
const emojiData = "https://cdn.jsdelivr.net/npm/emoji-picker-element-data@1.9.0";
let emojiTarget = null;

async function openEmojiPicker(photoId, opener) {
  const dialogElement = document.querySelector("#emoji-dialog");
  const holder = document.querySelector("#emoji-holder");
  emojiTarget = { photoId, opener };
  opener.disabled = true;
  try {
    const { Picker } = await import(`${emojiLibrary}/index.js`);
    const russian = document.documentElement.lang !== "en";
    const options = { locale: russian ? "ru" : "en", dataSource: `${emojiData}/${russian ? "ru" : "en"}/cldr/data.json` };
    if (russian) options.i18n = (await import(`${emojiLibrary}/i18n/ru_RU.js`)).default;
    const picker = new Picker(options);
    picker.className = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    picker.addEventListener("emoji-click", (event) => {
      const emoji = event.detail.unicode;
      dialogElement.close();
      if (emoji) void toggleReaction(emojiTarget.photoId, emoji, emojiTarget.opener);
    });
    holder.replaceChildren(picker);
    dialogElement.showModal();
  } catch (error) {
    console.error("Could not open the emoji picker.", error);
    setPhotoStatus("Эмодзи тізімі ашылмады.", "error");
  } finally {
    opener.disabled = false;
  }
}

document.querySelector("#emoji-close").addEventListener("click", () => document.querySelector("#emoji-dialog").close());
document.querySelector("#emoji-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

async function toggleReaction(photoId, emoji, button) {
  button.disabled = true;
  try {
    const client = await getSupabaseClient();
    const { error } = await client.rpc("toggle_reaction", {
      p_photo: photoId, p_emoji: emoji, p_device: getDeviceId(),
    });
    if (error) throw error;
    await loadReactions();
  } catch (error) {
    console.error("Could not react.", error);
    setPhotoStatus(error.code === "54000" ? "Бір фотоға ең көбі 10 реакция қоюға болады." : "Реакция жіберілмеді.", "error");
  } finally {
    button.disabled = false;
  }
}

// Реакциялар тізімі: негізгі үшеуі және басылғандары
function renderReactions(list, photoId, rows) {
  const others = rows.map((row) => row.symbol).filter((emoji) => !reactionEmojis.includes(emoji)).sort();
  const shown = [...reactionEmojis, ...others];
  list.replaceChildren(...shown.map((emoji) => {
    const row = rows.find((item) => item.symbol === emoji);
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-pressed", String(Boolean(row?.mine)));
    button.textContent = row ? `${emoji} ${row.total}` : emoji;
    button.addEventListener("click", () => void toggleReaction(photoId, emoji, button));
    return button;
  }));
}

function createReactionBar(photoId) {
  const bar = document.createElement("div");
  bar.className = "reactions";
  bar.dataset.photo = photoId;
  const list = document.createElement("div");
  list.className = "reaction-list";
  const more = document.createElement("button");
  more.type = "button";
  more.className = "reaction-more";
  more.textContent = "➕";
  more.setAttribute("aria-label", "Басқа реакция");
  more.setAttribute("aria-haspopup", "dialog");
  more.addEventListener("click", () => void openEmojiPicker(photoId, more));
  renderReactions(list, photoId, []);
  bar.append(list, more);
  return bar;
}

async function loadReactions() {
  if (sharedPhotos.length === 0) return;
  try {
    const client = await getSupabaseClient();
    if (!client) return;
    const { data, error } = await client.rpc("get_reactions", {
      p_photos: sharedPhotos.map((photo) => photo.id), p_device: getDeviceId(),
    });
    if (error) throw error;
    photoGrid.querySelectorAll(".reactions").forEach((bar) => {
      const rows = data.filter((item) => item.target === bar.dataset.photo);
      renderReactions(bar.querySelector(".reaction-list"), bar.dataset.photo, rows);
    });
  } catch (error) {
    console.error("Could not load reactions.", error);
  }
}

async function updateComment(comment, member) {
  const replacement = window.prompt("Пікірді өзгерту:", comment.text);
  if (replacement === null) return;
  const text = replacement.trim();
  if (text.length === 0 || text.length > 400) {
    setAdminStatus("Пікір мәтіні 1–400 таңба болуы керек.", "error");
    return;
  }

  try {
    const client = await getSupabaseClient();
    if (!client || !adminPassword) return;
    const { data, error } = await client.rpc("admin_update_comment", {
      candidate: adminPassword,
      target_id: comment.id,
      replacement: text,
    });
    if (error) throw error;
    if (data !== true) {
      closeAdminSession("Құпиясөз жарамсыз немесе уақытша бұғатталған.", "error");
      return;
    }
    setAdminStatus("Пікір өзгертілді.", "loaded");
    if (activeMember === member) await loadComments(member);
  } catch (error) {
    console.error("Could not update comment.", error);
    setAdminStatus(getAdminErrorMessage(error), "error");
  }
}

async function deleteComment(comment, member) {
  if (!window.confirm("Бұл пікірді өшіргің келе ме?")) return;

  try {
    const client = await getSupabaseClient();
    if (!client || !adminPassword) return;
    const { data, error } = await client.rpc("admin_delete_comment", {
      candidate: adminPassword,
      target_id: comment.id,
    });
    if (error) throw error;
    if (data !== true) {
      closeAdminSession("Құпиясөз жарамсыз немесе уақытша бұғатталған.", "error");
      return;
    }
    setAdminStatus("Пікір өшірілді.", "loaded");
    if (activeMember === member) await loadComments(member);
  } catch (error) {
    console.error("Could not delete comment.", error);
    setAdminStatus(getAdminErrorMessage(error), "error");
  }
}

function renderComments(comments) {
  currentComments = comments;
  commentList.replaceChildren();
  if (comments.length === 0) {
    setCommentStatus("Әзірге пікір жоқ. Бірінші болып пікір қалдыр!", "empty");
    return;
  }

  setCommentStatus(`${comments.length} пікір`, "loaded");
  comments.forEach((comment) => {
    const item = document.createElement("article");
    item.className = "comment-item";
    const header = document.createElement("div");
    header.className = "comment-item-header";
    const author = document.createElement("span");
    author.className = "comment-author";
    author.textContent = "Аноним";
    const time = document.createElement("time");
    time.className = "comment-time";
    const date = comment.createdAt instanceof Date
      ? comment.createdAt
      : comment.createdAt?.toDate?.();
    if (date) {
      time.dateTime = date.toISOString();
      time.textContent = new Intl.DateTimeFormat("kk-KZ", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    } else {
      time.textContent = "Жаңа ғана";
    }
    const body = document.createElement("p");
    body.className = "comment-text";
    body.textContent = comment.text;
    header.append(author, time);
    item.append(header, body);
    if (adminPassword && activeMember) {
      const member = activeMember;
      const actions = document.createElement("div");
      actions.className = "comment-admin-actions";
      const editButton = document.createElement("button");
      editButton.className = "comment-admin-action";
      editButton.type = "button";
      editButton.textContent = "Өзгерту";
      editButton.addEventListener("click", () => void updateComment(comment, member));
      const deleteButton = document.createElement("button");
      deleteButton.className = "comment-admin-action delete";
      deleteButton.type = "button";
      deleteButton.textContent = "Өшіру";
      deleteButton.addEventListener("click", () => void deleteComment(comment, member));
      actions.append(editButton, deleteButton);
      item.append(actions);
    }
    commentList.append(item);
  });
}

async function loadComments(member) {
  const requestId = ++commentsRequestId;
  currentComments = [];
  commentList.replaceChildren();
  commentForm.hidden = true;

  if (!getSupabaseConfig()) {
    setCommentStatus("Пікірлерді сақтау үшін Supabase баптауы қажет.", "setup-required");
    return;
  }

  setCommentStatus("Пікірлер жүктелуде...", "loading");
  try {
    if (requestId !== commentsRequestId) return;
    commentForm.hidden = false;
    const client = await getSupabaseClient();
    if (!client) return;
    const { data: rows, error } = await client
      .from("member_comments")
      .select("id, body, created_at")
      .eq("member_id", member.id)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    if (requestId !== commentsRequestId) return;
    const comments = rows.map((row) => ({
      id: row.id,
      text: row.body,
      createdAt: new Date(row.created_at),
    }));
    renderComments(comments);
  } catch (error) {
    console.error("Could not load public comments.", error);
    if (requestId === commentsRequestId) {
      setCommentStatus(getSupabaseErrorMessage(error), "error");
    }
  }
}

function setPhotoStatus(message, state = "") {
  photoStatus.textContent = message;
  photoStatus.className = `photo-status${state ? ` ${state}` : ""}`;
}

function renderSharedPhotos() {
  photoGrid.replaceChildren();
  if (sharedPhotos.length === 0) {
    const empty = document.createElement("div");
    empty.className = "photo-wall-empty";
    const sparkle = document.createElement("span");
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.textContent = "✦";
    const title = document.createElement("strong");
    title.textContent = "Тақта әзірге бос";
    const hint = document.createElement("span");
    hint.textContent = "Алғашқы фотоны сен жүктей аласың.";
    empty.append(sparkle, title, hint);
    photoGrid.append(empty);
    photoLoadMore.hidden = true;
    return;
  }

  sharedPhotos.forEach((photo) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    revealOnScroll(card);
    const preview = document.createElement("button");
    preview.className = "photo-card-preview";
    preview.type = "button";
    preview.setAttribute("aria-label", "Фотоны толық өлшемде көру");
    const image = document.createElement("img");
    image.src = photo.preview_data_url;
    image.alt = "RS 24o ортақ фото тақтасындағы сурет";
    image.loading = "lazy";
    image.decoding = "async";
    preview.append(image);
    preview.addEventListener("click", () => openPhotoViewer(photo));

    const caption = document.createElement("figcaption");
    caption.className = "photo-card-caption";
    const label = document.createElement("span");
    label.textContent = "Ортақ естелік";
    const date = document.createElement("time");
    const createdAt = new Date(photo.created_at);
    if (!Number.isNaN(createdAt.valueOf())) {
      date.dateTime = createdAt.toISOString();
      date.textContent = createdAt.toLocaleDateString("kk-KZ", { day: "numeric", month: "short" });
    } else {
      date.textContent = "";
    }
    caption.append(label, date);
    card.append(preview, caption, createReactionBar(photo.id));

    if (adminPassword) {
      const deleteButton = document.createElement("button");
      deleteButton.className = "photo-delete";
      deleteButton.type = "button";
      deleteButton.textContent = "Өшіру";
      deleteButton.setAttribute("aria-label", "Фотоны өшіру");
      deleteButton.addEventListener("click", () => void deleteSharedPhoto(photo, deleteButton));
      card.append(deleteButton);
    }
    photoGrid.append(card);
  });
  photoLoadMore.hidden = !sharedPhotosHasMore;
  void loadReactions();
}

function formatPhotoDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";
  return date.toLocaleDateString("kk-KZ", { day: "numeric", month: "long", year: "numeric" });
}

function openPhotoViewer(photo) {
  const dateLabel = formatPhotoDate(photo.created_at);
  photoViewerTitle.textContent = dateLabel ? `Ортақ фото · ${dateLabel}` : "Ортақ фото";
  photoViewerImage.removeAttribute("src");
  photoViewerImage.hidden = true;
  photoViewerImage.alt = dateLabel ? `Ортақ фото, ${dateLabel}` : "RS 24o ортақ фотосы";
  photoViewerDate.textContent = dateLabel;
  photoViewerDate.dateTime = photo.created_at || "";
  photoViewerStatus.textContent = "Жүктеліп жатыр...";
  photoViewerStatus.hidden = false;
  photoDownload.hidden = true;
  photoViewer.showModal();
  const requestId = ++photoViewerRequestId;
  void loadOriginalPhoto(photo, requestId);
}

async function loadOriginalPhoto(photo, requestId) {
  try {
    const client = await getSupabaseClient();
    if (!client) throw new Error("Supabase баптауы табылмады.");
    if (photo.media_path) {
      showStoredMedia(client, photo);
      return;
    }
    const { data, error } = await client
      .from("shared_photos")
      .select("image_data_url")
      .eq("id", photo.id)
      .single();
    if (error) throw error;
    if (requestId !== photoViewerRequestId || !photoViewer.open) return;

    photoViewerImage.src = data.image_data_url;
    await photoViewerImage.decode();
    if (requestId !== photoViewerRequestId || !photoViewer.open) return;
    photoViewerImage.hidden = false;
    photoViewerStatus.hidden = true;
    photoDownload.href = data.image_data_url;
    const extension = data.image_data_url.match(/^data:image\/(jpeg|png|webp);base64,/)?.[1] || "jpeg";
    photoDownload.download = `rs24o-photo-${photo.id}.${extension === "jpeg" ? "jpg" : extension}`;
    photoDownload.hidden = false;
  } catch (error) {
    console.error("Could not load original shared photo.", error);
    if (requestId === photoViewerRequestId && photoViewer.open) {
      photoViewerStatus.textContent = getSupabaseErrorMessage(error);
    }
  }
}

async function loadSharedPhotos(loadMore = false) {
  const requestId = ++photoRequestId;
  const offset = loadMore ? sharedPhotos.length : 0;
  if (!getSupabaseConfig()) {
    setPhotoStatus("Фото тақтасын қосу үшін Supabase баптауы қажет.", "error");
    return false;
  }

  if (!loadMore) {
    sharedPhotos = [];
    sharedPhotosHasMore = false;
    photoGrid.replaceChildren();
  } else {
    photoLoadMore.disabled = true;
  }
  setPhotoStatus("Ортақ фотолар жүктеліп жатыр...", "loading");
  try {
    const client = await getSupabaseClient();
    if (!client) return false;
    const { data: rows, error } = await client
      .from("shared_photos")
      .select("id, preview_data_url, created_at, media_path, media_kind")
      .order("created_at", { ascending: false })
      .range(offset, offset + sharedPhotoPageSize - 1);
    if (error) throw error;
    if (requestId !== photoRequestId) return false;
    sharedPhotos = loadMore ? [...sharedPhotos, ...rows] : rows;
    sharedPhotosHasMore = rows.length === sharedPhotoPageSize;
    renderSharedPhotos();
    setPhotoStatus(
      sharedPhotos.length === 0
        ? "Әзірше фото жоқ. Бірінші фотоны ортақ тақтаға жүкте!"
        : `${sharedPhotos.length} фото ортақ тақтада.`,
      "loaded",
    );
    return true;
  } catch (error) {
    console.error("Could not load shared photos.", error);
    if (requestId === photoRequestId) {
      setPhotoStatus(getSupabaseErrorMessage(error), "error");
    }
    return false;
  } finally {
    if (loadMore) photoLoadMore.disabled = false;
  }
}

async function deleteSharedPhoto(photo, button) {
  if (!adminPassword || !window.confirm("Бұл фотоны ортақ тақтадан өшіресің бе?")) return;
  button.disabled = true;
  setPhotoStatus("Фото өшіріліп жатыр...", "loading");
  try {
    const client = await getSupabaseClient();
    if (!client) return;
    const { data, error } = await client.rpc("admin_delete_shared_photo", {
      candidate: adminPassword,
      target_id: photo.id,
    });
    if (error) throw error;
    if (data !== true) {
      closeAdminSession("Құпиясөз жарамсыз немесе уақытша бұғатталған.", "error");
      return;
    }
    sharedPhotos = sharedPhotos.filter((item) => item.id !== photo.id);
    renderSharedPhotos();
    setPhotoStatus("Фото ортақ тақтадан өшірілді.", "loaded");
  } catch (error) {
    console.error("Could not delete shared photo.", error);
    setPhotoStatus(getAdminErrorMessage(error), "error");
  } finally {
    button.disabled = false;
  }
}

document.querySelectorAll(".group-highlights, .section-heading, .bottom-note, .photo-wall-board")
  .forEach(revealOnScroll);
renderMemberCards();
renderCurator();
void loadSiteLogo();
void loadMembers();
void loadSharedPhotos();

commentInput.addEventListener("input", () => {
  commentCount.textContent = `${commentInput.value.length} / 400`;
});

commentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = commentInput.value.trim();
  if (!activeMember || text.length === 0 || text.length > 400) return;

  commentSubmit.disabled = true;
  setCommentStatus("Пікір жіберіліп жатыр...", "loading");
  try {
    if (!getSupabaseConfig()) {
      setCommentStatus("Пікірлерді сақтау үшін Supabase баптауы қажет.", "setup-required");
      return;
    }
    const client = await getSupabaseClient();
    if (!client) return;
    const { error } = await client.from("member_comments").insert({
      member_id: activeMember.id,
      body: text,
    });
    if (error) throw error;
    commentInput.value = "";
    commentCount.textContent = "0 / 400";
    await loadComments(activeMember);
  } catch (error) {
    console.error("Could not submit public comment.", error);
    setCommentStatus(getSupabaseErrorMessage(error), "error");
  } finally {
    commentSubmit.disabled = false;
  }
});

photoLoadMore.addEventListener("click", () => void loadSharedPhotos(true));
photoViewerClose.addEventListener("click", () => photoViewer.close());
photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) photoViewer.close();
});
photoViewer.addEventListener("close", () => {
  photoViewerRequestId += 1;
  photoViewerImage.removeAttribute("src");
  photoViewerImage.hidden = true;
  photoViewerStatus.hidden = true;
  photoDownload.removeAttribute("href");
  photoDownload.hidden = true;
});

photoUploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const file = photoUploadInput.files?.[0];
  if (!file) return;

  photoUploadSubmit.disabled = true;
  setPhotoStatus("Файл жүктеліп жатыр...", "loading");
  try {
    if (!getSupabaseConfig()) {
      setPhotoStatus("Фотоны сақтау үшін Supabase баптауы қажет.", "error");
      return;
    }
    const extension = sharedMediaTypes[file.type];
    if (!extension) throw new Error("Тек JPG, PNG немесе WebP жүктеуге болады.");
    if (file.size > sharedMediaMaxBytes) throw new Error("Файл 50 МБ-тан аспасын.");
    const preview = await compressSharedPhotoPreview(file);
    if (preview.length > sharedPhotoPreviewMaxLength) throw new Error("Алдын ала көрініс тым үлкен.");
    const client = await getSupabaseClient();
    if (!client) return;
    const path = `${crypto.randomUUID()}.${extension}`;
    const stored = await client.storage.from("media").upload(path, file, { contentType: file.type });
    if (stored.error) throw stored.error;
    const { error } = await client.from("shared_photos").insert({
      preview_data_url: preview,
      media_path: path,
      media_kind: "image",
    });
    if (error) throw error;
    photoUploadInput.value = "";
    const loaded = await loadSharedPhotos();
    if (loaded) setPhotoStatus("Файл ортақ тақтаға қосылды.", "loaded");
  } catch (error) {
    console.error("Could not upload shared media.", error);
    setPhotoStatus(
      error instanceof Error && !error.statusCode ? error.message : getPhotoErrorMessage(error),
      "error",
    );
  } finally {
    photoUploadSubmit.disabled = false;
  }
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

adminMemberSelect.addEventListener("change", () => {
  const member = findMember(adminMemberSelect.value);
  if (member) fillAdminMemberForm(member);
  else resetAdminMemberForm();
});

adminAddMember.addEventListener("click", () => {
  resetAdminMemberForm();
  setAdminStatus("Жаңа адамның мәліметін толтыр.");
  adminMemberName.focus();
});

adminMemberPhoto.addEventListener("change", async () => {
  const file = adminMemberPhoto.files?.[0];
  if (!file) return;
  const token = ++avatarSelectionToken;
  setAdminStatus("Фото кішірейтіліп жатыр...");
  try {
    const dataUrl = await compressMemberPhoto(file);
    if (token !== avatarSelectionToken) return;
    setAdminPhotoPreview(dataUrl);
    setAdminStatus("Фото дайын.");
  } catch (error) {
    if (token !== avatarSelectionToken) return;
    adminMemberPhoto.value = "";
    setAdminStatus(error.message, "error");
  }
});

adminRemovePhoto.addEventListener("click", () => {
  avatarSelectionToken += 1;
  adminMemberPhoto.value = "";
  setAdminPhotoPreview(null);
});

adminMemberForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = adminMemberName.value.trim();
  const role = adminMemberRole.value.trim();
  const bio = adminMemberBio.value.trim();
  const interests = adminMemberInterests.value
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (!name || !role || name.length > 50 || role.length > 60 || bio.length > 500) {
    setAdminStatus("Аты, рөлі немесе мәліметі жарамсыз.", "error");
    return;
  }
  if (interests.length > 8 || interests.some((item) => item.length > 40)) {
    setAdminStatus("8-ге дейін қызығушылық жаз. Әрқайсысы 40 таңбадан аспасын.", "error");
    return;
  }

  const editingId = editingMemberId;
  const targetId = editingId || createMemberId();
  adminMemberSave.disabled = true;
  setAdminStatus("Адамның мәліметі сақталып жатыр...");
  try {
    const client = await getSupabaseClient();
    if (!client || !adminPassword) return;
    const rpcName = editingId ? "admin_update_member" : "admin_create_member";
    const args = {
      p_candidate: adminPassword,
      p_member_name: name,
      p_bio: bio,
      p_role: role,
      p_interests: interests,
      p_avatar_data_url: selectedAvatarDataUrl,
    };
    if (editingId) args.p_target_id = editingId;
    else args.p_member_id = targetId;

    const { data, error } = await client.rpc(rpcName, args);
    if (error) throw error;
    if (data !== true) {
      closeAdminSession("Құпиясөз жарамсыз немесе уақытша бұғатталған.", "error");
      return;
    }

    if (!await loadMembers(true)) return;
    populateAdminMemberSelect(targetId);
    const savedMember = findMember(targetId);
    if (savedMember) fillAdminMemberForm(savedMember);
    setAdminStatus(editingId ? "Адам мәліметі жаңартылды." : "Жаңа адам қосылды.", "loaded");
  } catch (error) {
    console.error("Could not save group member.", error);
    setAdminStatus(getAdminErrorMessage(error), "error");
  } finally {
    adminMemberSave.disabled = false;
  }
});

adminMemberDelete.addEventListener("click", async () => {
  const member = members.find((item) => item.id === editingMemberId);
  if (!member || !window.confirm(`${member.name} адамын және оның пікірлерін өшіресің бе?`)) return;

  adminMemberDelete.disabled = true;
  setAdminStatus("Адам өшіріліп жатыр...");
  try {
    const client = await getSupabaseClient();
    if (!client || !adminPassword) return;
    const { data, error } = await client.rpc("admin_delete_member", {
      p_candidate: adminPassword,
      p_target_id: member.id,
    });
    if (error) throw error;
    if (data !== true) {
      closeAdminSession("Құпиясөз жарамсыз немесе уақытша бұғатталған.", "error");
      return;
    }

    if (!await loadMembers(true)) return;
    populateAdminMemberSelect();
    resetAdminMemberForm();
    setAdminStatus("Адам және оның пікірлері өшірілді.", "loaded");
  } catch (error) {
    console.error("Could not delete group member.", error);
    setAdminStatus(getAdminErrorMessage(error), "error");
  } finally {
    adminMemberDelete.disabled = false;
  }
});

adminLogoInput.addEventListener("change", async () => {
  const file = adminLogoInput.files?.[0];
  if (!file) return;
  const token = ++logoSelectionToken;
  setAdminStatus("Белгіше фотосы дайындалып жатыр...");
  try {
    const dataUrl = await compressMemberPhoto(file);
    if (token !== logoSelectionToken) return;
    setAdminLogoPreview(dataUrl);
    setAdminStatus("Фото көрінісі дайын. Оны сақтау үшін батырманы бас.", "loaded");
  } catch (error) {
    if (token !== logoSelectionToken) return;
    adminLogoInput.value = "";
    setAdminStatus(
      error instanceof Error ? error.message : getAdminErrorMessage(error),
      "error",
    );
  }
});

adminLogoReset.addEventListener("click", () => {
  logoSelectionToken += 1;
  adminLogoInput.value = "";
  setAdminLogoPreview(null);
  setAdminStatus("Бастапқы RS белгішесі таңдалды. Өзгерісті сақтау үшін батырманы бас.");
});

adminLogoForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!adminPassword) return;
  if (selectedSiteLogoDataUrl === savedSiteLogoDataUrl) {
    setAdminStatus("Белгіше өзгерген жоқ.");
    return;
  }

  adminLogoSave.disabled = true;
  setAdminStatus("RS белгішесі сақталып жатыр...", "loading");
  try {
    const client = await getSupabaseClient();
    if (!client) {
      setAdminStatus("Supabase баптауы табылмады.", "error");
      return;
    }
    const { data, error } = await client.rpc("admin_update_site_logo", {
      candidate: adminPassword,
      replacement: selectedSiteLogoDataUrl,
    });
    if (error) throw error;
    if (data !== true) {
      closeAdminSession("Құпиясөз жарамсыз немесе уақытша бұғатталған.", "error");
      return;
    }
    savedSiteLogoDataUrl = selectedSiteLogoDataUrl;
    renderSiteLogo(savedSiteLogoDataUrl);
    adminLogoInput.value = "";
    setAdminStatus("RS белгішесі жаңартылды.", "loaded");
  } catch (error) {
    console.error("Could not save the site logo.", error);
    setAdminStatus(getAdminErrorMessage(error), "error");
  } finally {
    adminLogoSave.disabled = false;
  }
});

adminToggle.addEventListener("click", () => {
  if (adminPassword) {
    adminPasswordInput.value = "";
    adminLoginForm.hidden = true;
    adminPanel.hidden = false;
    adminLock.hidden = false;
    setAdminStatus("Әкімші режимі қосулы.");
  } else {
    adminLoginForm.hidden = false;
    adminPanel.hidden = true;
    adminLock.hidden = true;
    adminPasswordInput.value = "";
    setAdminStatus("");
  }
  adminDialog.showModal();
  if (!adminPassword) adminPasswordInput.focus();
});

adminClose.addEventListener("click", () => adminDialog.close());
adminDialog.addEventListener("click", (event) => {
  if (event.target === adminDialog) adminDialog.close();
});

adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const candidate = adminPasswordInput.value;
  if (candidate.length < 16 || candidate.length > 128) {
    setAdminStatus("Құпиясөз 16–128 таңба аралығында болуы керек.", "error");
    return;
  }

  adminLoginSubmit.disabled = true;
  setAdminStatus("Құпиясөз тексеріліп жатыр...", "loading");
  try {
    const client = await getSupabaseClient();
    if (!client) {
      setAdminStatus("Supabase баптауы табылмады.", "error");
      return;
    }
    const { data, error } = await client.rpc("verify_admin_password", {
      candidate,
    });
    if (error) throw error;
    if (data !== true) {
      setAdminStatus("Құпиясөз қате немесе уақытша бұғатталған.", "error");
      adminPasswordInput.value = "";
      adminPasswordInput.focus();
      return;
    }

    adminPassword = candidate;
    adminPasswordInput.value = "";
    if (!await loadMembers(true)) {
      adminPassword = null;
      return;
    }
    adminLoginForm.hidden = true;
    adminPanel.hidden = false;
    adminLock.hidden = false;
    populateAdminMemberSelect();
    resetAdminMemberForm();
    setAdminStatus("Әкімші режимі қосылды.");
    renderComments(currentComments);
    renderSharedPhotos();
  } catch (error) {
    console.error("Could not authenticate admin.", error);
    setAdminStatus(getAdminErrorMessage(error), "error");
  } finally {
    adminLoginSubmit.disabled = false;
  }
});

adminLock.addEventListener("click", () => {
  closeAdminSession("Әкімші режимі жабылды.");
  adminPasswordInput.focus();
});

function closeAdminSession(message, state = "") {
  adminPassword = null;
  adminPasswordInput.value = "";
  adminLoginForm.hidden = false;
  adminPanel.hidden = true;
  adminLock.hidden = true;
  setAdminStatus(message, state);
  renderComments(currentComments);
  renderSharedPhotos();
}
