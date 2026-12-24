// NEXTCHAPTER — First MVP
// Local prototype: conversations are simulated, not AI-powered yet.

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const readData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

function updateDate() {
  const today = new Date();
  $("#today").textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function navigate(viewName) {
  const target = $("#" + viewName);
  if (!target) return;

  $$(".view").forEach(view => view.classList.remove("active"));
  target.classList.add("active");

  $$(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.view === viewName);
  });

  $("#page-label").textContent = viewName.toUpperCase();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$$(".nav-link").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.view));
});

$$("[data-go]").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.go));
});

// Future-self conversation prototype
const replies = [
  "I hear you. And I want you to remember that you don't need to figure out your entire life today. What's one small thing we can work on together? ♡",
  "It's okay to have difficult days. They don't erase all the progress you've made. I'm proud of you for showing up.",
  "Let's take a step back. What does the person you want to become value most? Maybe we can start there.",
  "You know what I wish you understood earlier? You don't need everyone's approval to build a life that feels right to you.",
  "I believe in the little things you're doing, even when nobody notices them. Keep going, one step at a time. ✧",
  "Let's not compare your chapter one with somebody else's chapter twenty. Your journey is allowed to look different."
];

let replyIndex = 0;

function addMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble " + type;
  bubble.textContent = message;
  $("#chat-messages").appendChild(bubble);
  $("#chat-messages").scrollTop = $("#chat-messages").scrollHeight;
}

function sendMessage(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;

  addMessage(cleanMessage, "sent");
  $("#chat-input").value = "";

  setTimeout(() => {
    const reply = replies[replyIndex % replies.length];
    replyIndex++;
    addMessage(reply, "received");
  }, 650);
}

$("#chat-form").addEventListener("submit", event => {
  event.preventDefault();
  sendMessage($("#chat-input").value);
});

$$(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.textContent);
  });
});

// Reflections
function renderReflections() {
  const items = readData("nextchapter-reflections");
  const container = $("#reflection-list");

  container.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Your thoughts will find a home here.";
    container.appendChild(empty);
    return;
  }

  items.slice().reverse().forEach(item => {
    const card = document.createElement("article");
    card.className = "saved-item";

    const heading = document.createElement("strong");
    heading.textContent = item.date;

    const content = document.createElement("p");
    content.textContent = item.text;

    card.append(heading, content);
    container.appendChild(card);
  });
}

$("#save-reflection").addEventListener("click", () => {
  const text = $("#reflection-input").value.trim();
  const status = $("#reflection-status");

  if (!text) {
    status.textContent = "Write a little something before saving. ♡";
    return;
  }

  const items = readData("nextchapter-reflections");
  items.push({
    text,
    date: new Date().toLocaleDateString("en-IN")
  });

  saveData("nextchapter-reflections", items);
  $("#reflection-input").value = "";
  status.textContent = "Your reflection has been saved. ♡";
  renderReflections();
});

// Memories
function renderMemories() {
  const items = readData("nextchapter-memories");
  const container = $("#memory-list");

  container.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Your saved memories will appear here.";
    container.appendChild(empty);
    return;
  }

  items.slice().reverse().forEach(item => {
    const card = document.createElement("article");
    card.className = "saved-item";

    const heading = document.createElement("strong");
    heading.textContent = item.title;

    const content = document.createElement("p");
    content.textContent = item.content;

    const date = document.createElement("small");
    date.textContent = item.date;
    date.style.color = "#a49aa3";

    card.append(heading, content, date);
    container.appendChild(card);
  });
}

$("#save-memory").addEventListener("click", () => {
  const title = $("#memory-title").value.trim();
  const content = $("#memory-content").value.trim();
  const status = $("#memory-status");

  if (!title || !content) {
    status.textContent = "Please add a title and your memory. ♡";
    return;
  }

  const items = readData("nextchapter-memories");

  items.push({
    title,
    content,
    date: new Date().toLocaleDateString("en-IN")
  });

  saveData("nextchapter-memories", items);

  $("#memory-title").value = "";
  $("#memory-content").value = "";
  status.textContent = "A little piece of your story is saved. ♡";

  renderMemories();
});

// Initialisation
updateDate();
renderReflections();
renderMemories();
