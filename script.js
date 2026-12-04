const members = [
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

const memberGrid = document.querySelector("#member-grid");
const dialog = document.querySelector("#member-dialog");
const dialogAvatar = document.querySelector("#dialog-avatar");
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

let activeMember = null;
let commentsRequestId = 0;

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

function renderComments(comments) {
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
    commentList.append(item);
  });
}

async function loadComments(member) {
  const requestId = ++commentsRequestId;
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
      .select("body, created_at")
      .eq("member_id", member.id)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    if (requestId !== commentsRequestId) return;
    const comments = rows.map((row) => ({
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

members.forEach((member, index) => {
  const card = document.createElement("button");
  card.className = "member-card";
  card.type = "button";
  card.setAttribute("aria-haspopup", "dialog");
  card.setAttribute("aria-label", `${member.name} профилін ашу`);

  const top = document.createElement("span");
  top.className = "card-top";
  const avatar = document.createElement("span");
  avatar.className = "member-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = member.name.charAt(0);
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
    dialogAvatar.className = `dialog-avatar tone-${index % 5}`;
    dialogAvatar.textContent = member.name.charAt(0);
    dialogName.textContent = member.name;
    dialogRole.textContent = member.role;
    dialogBio.textContent = member.bio;
    dialogInterests.replaceChildren();
    member.interests.forEach((interest) => {
      const chip = document.createElement("span");
      chip.className = "interest-chip";
      chip.textContent = interest;
      dialogInterests.append(chip);
    });
    dialog.showModal();
    void loadComments(member);
  });
  memberGrid.append(card);
});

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

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
