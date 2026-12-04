const members = [
  { name: "Айзере", role: "Топ мүшесі", bio: "Бұл профильді Айзеренің қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Дако", role: "Топ мүшесі", bio: "Бұл профильді Даконың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Нурбакыт", role: "Топ мүшесі", bio: "Бұл профильді Нурбакыттың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Аягоз", role: "Топ мүшесі", bio: "Бұл профильді Аягоздың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Дакош", role: "Топ мүшесі", bio: "Бұл профильді Дакоштың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Дидар", role: "Топ мүшесі", bio: "Бұл профильді Дидардың қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Дамир", role: "Топ мүшесі", bio: "Бұл профильді Дамирдің қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Мади", role: "Топ мүшесі", bio: "Бұл профильді Мадидің қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Айым", role: "Топ мүшесі", bio: "Бұл профильді Айымның қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
  { name: "Альфия", role: "Топ мүшесі", bio: "Бұл профильді Альфияның қысқаша таныстыруымен толықтырыңыз.", interests: ["Қызығушылығыңызды қосыңыз"] },
];

const memberGrid = document.querySelector("#member-grid");
const dialog = document.querySelector("#member-dialog");
const dialogAvatar = document.querySelector("#dialog-avatar");
const dialogName = document.querySelector("#dialog-name");
const dialogRole = document.querySelector("#dialog-role");
const dialogBio = document.querySelector("#dialog-bio");
const dialogInterests = document.querySelector("#dialog-interests");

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
  });
  memberGrid.append(card);
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
