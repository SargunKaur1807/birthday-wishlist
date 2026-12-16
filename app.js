const screen = document.querySelector("#screen");
const progress = document.querySelector("#progress");
const states = ["home"];
let selectedBudget = 0;

const budgetNames = ["Below 500", "500 – 1500", "1500 – 5000", "5000 +"];
const giftSets = [
  [
    { title: "Scented candles", description: "Get a good scent... I don't need to explain why." },
    { title: "Bookish accessories", description: "Tote bags, bookmarks, and literally everything related to books." },
    { title: "Keychains", description: "They need to be cute. That's the only requirement." },
  ],
  [
    { title: "Books", description: "Koi bhi chalegi, until it repeats in my library." },
    { title: "Coffee mugs !!!!", description: "" },
    { title: "Soft toys", description: "The bigger, the better." },
  ],
  [
    { title: "Bean Bag", description: "aka mera bistra" },
    { title: "Merch 👉🏻👈🏻", description: "Haikyuu, One Direction, and Friends." },
    { title: "Badminton 🏸", description: "" },
  ],
  [
    { title: "Concert tickets", description: "" },
    { title: "GOA trip", description: "" },
    { title: "Kindle", description: "" },
    { title: "SIP 😭", description: "" },
  ],
];

function setProgress(state) {
  const percentages = { home: 0, budgets: 25, gifts: 60, really: 45, bigGifts: 75, invite: 100 };
  progress.style.width = `${percentages[state] ?? 0}%`;
}

function changeScreen(state, render) {
  screen.classList.add("is-exiting");
  window.setTimeout(() => {
    screen.innerHTML = render();
    screen.classList.remove("is-exiting");
    screen.dataset.state = state;
    setProgress(state);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 160);
}

function backButton() {
  return `<button class="back-button" type="button" data-action="back" aria-label="Go back">← Back</button>`;
}

function renderHome() {
  return `
    <div class="hero">
      <p class="birthday-kicker">✦ &nbsp; IT'S MY BIRTHDAY &nbsp; ✦</p>
      <h1>My Birthday is here</h1>
      <p class="hero-subtitle">You Are Invited</p>
      <button class="button glitter-button" type="button" data-action="start">
        lets gooo <span class="glitter-arrow" aria-hidden="true">➜</span>
      </button>
      <div class="home-reader" aria-hidden="true">
        <span class="space-pal crew-cyan reader-crew"><i class="party-hat"></i><i class="crew-pack"></i><i class="crew-visor"></i><i class="crew-leg crew-leg-left"></i><i class="crew-leg crew-leg-right"></i></span>
        <span class="reading-book">📖</span>
      </div>
    </div>`;
}

function renderBudgets() {
  return `
    <div class="budget-screen">
      <div class="screen-top">${backButton()}</div>
      <h1 class="screen-title">Choose your budget</h1>
      <div class="budget-grid">
        ${budgetNames.map((name, index) => `
          <button class="budget-card budget-${index + 1}" type="button" data-budget="${index}">
            <span class="budget-label">${name}</span>
            <span class="budget-arrow" aria-hidden="true">↗</span>
          </button>`).join("")}
      </div>
    </div>`;
}

function renderGifts(items, big = false) {
  return `
    <div class="gifts-screen">
      <div class="screen-top">${backButton()}</div>
      <h1 class="screen-title">${big ? "AWWW" : budgetNames[selectedBudget]}</h1>
      <div class="gift-grid ${big ? "big-gift-grid" : ""}">
        ${items.map((gift) => `
          <button class="gift-card" type="button" data-action="invite" aria-label="Choose ${gift.title}">
            <span class="gift-title">${gift.title}</span>
            ${gift.description ? `<span class="gift-description">${gift.description}</span>` : ""}
          </button>`).join("")}
      </div>
    </div>`;
}

function renderReally() {
  return `
    <div class="interstitial-screen">
      <div class="screen-top">${backButton()}</div>
      <h1 class="impact-title">MAT KAR LADLE</h1>
      <button class="button glitter-button" type="button" data-action="big-gifts">
        CHULL <span class="glitter-arrow" aria-hidden="true">➜</span>
      </button>
    </div>`;
}

function renderInvite() {
  return `
    <div class="invite-screen">
      <div class="screen-top">${backButton()}</div>
      <div class="invite-illustration" aria-hidden="true">
        <span class="invite-spark invite-spark-one">✦</span>
        <span class="invite-spark invite-spark-two">✧</span>
        <span class="invite-spark invite-spark-three">✦</span>
        <span class="cake-emoji">🎂</span>
        <span class="space-pal crew-cyan invite-crew"><i class="party-hat"></i><i class="crew-pack"></i><i class="crew-visor"></i><i class="crew-leg crew-leg-left"></i><i class="crew-leg crew-leg-right"></i></span>
      </div>
      <h1 class="screen-title">You're invited! 🎉</h1>
      <p class="invite-copy">Your presence is part of the present!</p>
      <div class="event-details">
        <p><span>WHEN</span><strong>18th December · 9:30 PM</strong></p>
        <p><span>WHERE</span><strong>Barbeque Nation, Parle Square Mall<br />Vile Parle East</strong></p>
      </div>
      <div class="attendance-box">
        <strong>See you there 👀</strong>
      </div>
      <p class="attendance-note">Can't wait to celebrate with you! 💗</p>
    </div>`;
}

function navigate(state, renderer) {
  states.push(state);
  changeScreen(state, renderer);
}

function goBack() {
  if (states.length <= 1) return;
  states.pop();
  const previous = states[states.length - 1];
  const renderers = {
    home: renderHome,
    budgets: renderBudgets,
    gifts: () => renderGifts(giftSets[selectedBudget]),
    really: renderReally,
    bigGifts: () => renderGifts(giftSets[3], true),
    invite: renderInvite,
  };
  changeScreen(previous, renderers[previous]);
}

screen.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action], [data-budget]");
  if (!target) return;
  if (target.dataset.action === "start") navigate("budgets", renderBudgets);
  if (target.dataset.action === "back") goBack();
  if (target.dataset.action === "big-gifts") navigate("bigGifts", () => renderGifts(giftSets[3], true));
  if (target.dataset.action === "invite") navigate("invite", renderInvite);
  if (target.hasAttribute("data-budget")) {
    selectedBudget = Number(target.dataset.budget);
    if (selectedBudget === 3) navigate("really", renderReally);
    else navigate("gifts", () => renderGifts(giftSets[selectedBudget]));
  }
});

screen.innerHTML = renderHome();
screen.dataset.state = "home";
