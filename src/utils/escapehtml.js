const HTML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(string) {
  return String(string).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

export function escapeDeep(value) {
  if (typeof value === "string") {
    return escapeHtml(value);
  }
  if (Array.isArray(value)) {
    return value.map(escapeDeep);
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [key, escapeDeep(val)]),
    );
  }
  return value;
}
