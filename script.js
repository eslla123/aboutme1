const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
const THEME_KEY = "ursula-about-theme";
const themeButton = document.getElementById("theme-button");

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  }
}

const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme === "dark");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("dark-mode");
    localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
    applyTheme(nextDark);
  });
}
const highlights = [
  {
    title: "Indomie Appreciation Society",
    description: "Always ready for a quick bowl at any hour of the day or night.",
    colorClass: "pink",
    likes: 12
  },
  {
    title: "Professional Nap Taker",
    description: "Turning power naps and weekend lie-ins into a full-time hobby.",
    colorClass: "yellow",
    likes: 19
  },
  {
    title: "Movie & TikTok Marathoner",
    description: "Queueing up watchlists, catching trends, and relaxing offline.",
    colorClass: "blue",
    likes: 15
  }
];

const projectList = document.getElementById("project-list");
if (projectList) {
  highlights.forEach((item) => {
    const article = document.createElement("article");
    article.className = `card ${item.colorClass}`;

    const contentDiv = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    contentDiv.appendChild(heading);
    contentDiv.appendChild(desc);

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = "like-button";
    let count = item.likes;
    let liked = false;
    likeBtn.textContent = `❤️ ${count}`;

    likeBtn.addEventListener("click", () => {
      liked = !liked;
      count += liked ? 1 : -1;
      likeBtn.classList.toggle("liked", liked);
      likeBtn.textContent = `${liked ? "💖" : "❤️"} ${count}`;
    });

    article.appendChild(contentDiv);
    article.appendChild(likeBtn);
    projectList.appendChild(article);
  });
}

// 4. Random fact generator
const facts = [
  "Octopuses have three hearts and blue blood.",
  "Honey never spoils—archaeologists have found pots of honey in ancient tombs that are still safe to eat.",
  "Wombat poop is cube-shaped so it doesn't roll away.",
  "Bananas are berries, whereas strawberries are not.",
  "Sea otters hold hands while sleeping so they don't drift apart."
];

const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");
let lastFactIndex = -1;

if (factButton && factText) {
  factButton.addEventListener("click", () => {
    let nextIndex = Math.floor(Math.random() * facts.length);
    if (facts.length > 1 && nextIndex === lastFactIndex) {
      nextIndex = (nextIndex + 1) % facts.length;
    }
    lastFactIndex = nextIndex;
    factText.textContent = facts[nextIndex];
  });
}

// 5. Contact form character counter + validation + mailto draft
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("visitor-name");
const emailInput = document.getElementById("visitor-email");
const messageInput = document.getElementById("visitor-message");
const messageCount = document.getElementById("message-count");
const feedback = document.getElementById("form-feedback");

if (messageInput && messageCount) {
  messageInput.addEventListener("input", () => {
    const len = messageInput.value.length;
    const remaining = Math.max(0, 10 - len);
    messageCount.textContent =
      remaining > 0
        ? `${len} characters (${remaining} more needed)`
        : `${len} characters (minimum met)`;
  });
}

if (form && nameInput && emailInput && messageInput && feedback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name) {
      feedback.textContent = "Please enter your name first.";
      nameInput.focus();
      return;
    }
    if (!emailValid) {
      feedback.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }
    if (message.length < 10) {
      feedback.textContent = "Your message needs at least 10 characters.";
      messageInput.focus();
      return;
    }

    const subject = encodeURIComponent(`Hello from ${name} (About Me Website)`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    feedback.textContent = "Opening your email app with a pre-filled draft...";
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
}
