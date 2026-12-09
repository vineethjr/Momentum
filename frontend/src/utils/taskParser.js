const VALID_CATEGORIES = [
  "General",
  "Study",
  "Work",
  "Personal",
  "Fitness",
  "Finance",
  "Shopping",
  "Goals",
];

function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Parse YYYY-MM-DD as local midnight (avoids UTC shift in negative timezones).
 */
export function parseLocalDate(dateStr) {
  if (!dateStr) return null;
  const parts = String(dateStr).split("-");
  if (parts.length !== 3) return new Date(dateStr);
  const [y, m, d] = parts.map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Parse natural language tokens from Quick Add input:
 * - #Category (e.g. #Work, #Study)
 * - !High / !Medium / !Low
 * - @daily / @weekdays / @weekly
 * - "today", "tomorrow", "next week"
 */
export function parseNaturalTaskInput(rawInput, fallbackCategory = "General") {
  let text = (rawInput || "").trim();
  let category = fallbackCategory;
  let priority = "Medium";
  let due_date = "";
  let recurrence = "none";

  // Extract #Category
  text = text.replace(/#([A-Za-z]+)/g, (match, cat) => {
    const found = VALID_CATEGORIES.find(
      (c) => c.toLowerCase() === cat.toLowerCase()
    );
    if (found) {
      category = found;
      return "";
    }
    return match;
  });

  // Extract !Priority
  text = text.replace(/!(high|medium|low)\b/gi, (_, p) => {
    priority = p.charAt(0).toUpperCase() + p.slice(1).toLowerCase();
    return "";
  });

  // Extract @recurrence
  text = text.replace(/@(daily|weekdays|weekly)\b/gi, (_, r) => {
    recurrence = r.toLowerCase();
    return "";
  });

  // Extract relative dates
  const now = new Date();
  if (/\btoday\b/i.test(text)) {
    due_date = toISODate(now);
    text = text.replace(/\btoday\b/i, "");
  } else if (/\btomorrow\b/i.test(text)) {
    const tmr = new Date(now);
    tmr.setDate(tmr.getDate() + 1);
    due_date = toISODate(tmr);
    text = text.replace(/\btomorrow\b/i, "");
  } else if (/\bnext week\b/i.test(text)) {
    const nw = new Date(now);
    nw.setDate(nw.getDate() + 7);
    due_date = toISODate(nw);
    text = text.replace(/\bnext week\b/i, "");
  }

  const title = text.replace(/\s+/g, " ").trim();
  return { title, category, priority, due_date, recurrence };
}
