"use strict";

const byId = id => document.getElementById(id);
const hourMs = 3600000;
const dayMs = 24 * hourMs;

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = `${content}`;
  if (className) node.className = className;
  return node;
}

function link(label, url) {
  const anchor = element("a", label);
  anchor.href = url;
  return anchor;
}

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(`otukpo.v1.${key}`));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveList(key, values, status) {
  try {
    localStorage.setItem(`otukpo.v1.${key}`, JSON.stringify(values));
    return true;
  } catch {
    status.textContent = `Your browser could not save this change. Check its storage settings and try again.`;
    return false;
  }
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

// Work with UTC timestamps so every visitor sees the same Nigerian session time.
function nextSessions(now = Date.now()) {
  const wat = new Date(now + hourMs);
  const midnight = Date.UTC(wat.getUTCFullYear(), wat.getUTCMonth(), wat.getUTCDate());
  return sessions.map(session => {
    const daysAhead = (session.weekday - wat.getUTCDay() + 7) % 7;
    let start = midnight + daysAhead * dayMs + (session.hour - 1) * hourMs;
    if (start <= now) start += 7 * dayMs;
    return { ...session, start, key: `${session.id}-${start}` };
  }).sort((a, b) => a.start - b.start);
}

function formatDate(start, options) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", ...options }).format(start);
}

function renderEvents() {
  const select = byId("session");
  const upcoming = nextSessions();
  const visible = select ? upcoming : upcoming.slice(0, 2);
  visible.forEach(session => {
    const row = element("article", undefined, "session");
    const date = element("time", formatDate(session.start, { month: "short" }), "date");
    date.dateTime = new Date(session.start).toISOString();
    date.append(element("b", formatDate(session.start, { day: "2-digit" })));
    const details = element("div");
    const time = formatDate(session.start, { hour: "2-digit", minute: "2-digit" });
    details.append(element("h3", session.title), element("p", `${session.place} · ${time} WAT`, "meta"));
    if (select) {
      details.append(element("p", session.description));
      const day = formatDate(session.start, { day: "numeric", month: "short" });
      select.add(new Option(`${session.title} · ${day}, ${time} WAT`, session.key));
    }
    row.append(date, details);
    byId("events").append(row);
  });
}

function renderSpotlight() {
  const picks = resources.filter(item => ["mdn", "cs50p", "git", "odin"].includes(item.id));
  // Monday 5 January 1970 at midnight WAT is the first reference week.
  const week = Math.floor((Date.now() - (4 * dayMs - hourMs)) / (7 * dayMs));
  const pick = picks[week % picks.length];
  byId("spotlight").append(element("h3", pick.title), element("p", pick.description), link(`Explore resource`, pick.url));
}

function resourceCard(item, saved) {
  const card = element("article", undefined, "card");
  const button = element("button", saved ? `Bookmarked` : `Bookmark`, "light");
  button.type = "button";
  button.dataset.bookmark = item.id;
  button.setAttribute("aria-label", `Bookmark ${item.title}`);
  button.setAttribute("aria-pressed", `${saved}`);
  const actions = element("div", undefined, "actions");
  actions.append(link(`Visit resource`, item.url), button);
  card.append(element("span", item.category, "tag"), element("h2", item.title),
    element("p", item.level, "meta"), element("p", item.description), actions);
  return card;
}

function renderDirectory() {
  const bookmarks = readList("bookmarks");
  const additions = readList("resources").filter(item => item && safeUrl(item.url));
  const matches = [...resources, ...additions].filter(item =>
    (!byId("category").value || item.category === byId("category").value) &&
    (!byId("level").value || item.level === byId("level").value) &&
    (!byId("saved").checked || bookmarks.includes(item.id))
  );
  byId("catalog").replaceChildren(...matches.map(item => resourceCard(item, bookmarks.includes(item.id))));
  byId("count").textContent = matches.length
    ? `${matches.length} resource${matches.length === 1 ? "" : "s"} shown.`
    : `No matching resources. Reset the filters or bookmark a resource first.`;
}

function setupDirectory() {
  renderDirectory();
  byId("filters").addEventListener("change", renderDirectory);
  byId("filters").addEventListener("reset", () => requestAnimationFrame(renderDirectory));
  byId("catalog").addEventListener("click", event => {
    const button = event.target.closest("button[data-bookmark]");
    if (!button) return;
    const id = button.dataset.bookmark;
    const current = readList("bookmarks");
    const updated = current.includes(id) ? current.filter(key => key !== id) : [...current, id];
    if (saveList("bookmarks", updated, byId("count"))) {
      renderDirectory();
      const replacement = [...byId("catalog").querySelectorAll("button")].find(node => node.dataset.bookmark === id);
      (replacement || byId("saved")).focus();
    }
  });
}

function registerRsvp(event) {
  event.preventDefault();
  const session = byId("session");
  const status = byId("rsvp-status");
  const saved = readList("rsvps");
  const name = session.selectedOptions[0].textContent;
  if (saved.includes(session.value)) {
    status.textContent = `Your RSVP is already saved for ${name}.`;
  } else if (saveList("rsvps", [...saved, session.value], status)) {
    status.textContent = `RSVP saved for ${name} on this device.`;
  }
}

function addResource(event) {
  event.preventDefault();
  const status = byId("suggest-status");
  const url = safeUrl(byId("url").value);
  const title = byId("title").value.trim();
  const description = byId("description").value.trim();
  if (!url || !title || !description) {
    status.textContent = `Enter a title, a description, and a full http or https website address.`;
    return;
  }
  const additions = readList("resources");
  if ([...resources, ...additions].some(item => safeUrl(item.url) === url)) {
    status.textContent = `This website address is already in the directory.`;
    return;
  }
  const resource = { id: `local-${crypto.randomUUID()}`, title, url, description,
    category: byId("topic").value, level: byId("difficulty").value };
  if (saveList("resources", [...additions, resource], status)) {
    event.currentTarget.reset();
    status.textContent = `Added “${title}” to your directory on this device.`;
  }
}

if (byId("events")) renderEvents();
if (byId("spotlight")) renderSpotlight();
if (byId("catalog")) setupDirectory();
if (byId("rsvp")) {
  byId("rsvp").addEventListener("submit", registerRsvp);
  byId("suggest").addEventListener("submit", addResource);
}
