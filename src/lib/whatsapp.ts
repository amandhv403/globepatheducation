export const WHATSAPP_DIGITS = "8801828547270";

export function whatsappLink(heading: string, form: HTMLFormElement, digits = WHATSAPP_DIGITS) {
  const lines: string[] = [];
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((field) => {
    if (field.type === "checkbox" || !field.value.trim()) return;
    const label = field.closest("label")?.childNodes[0]?.textContent?.replace("*", "").trim() || field.name;
    lines.push(`${label}: ${field.value.trim()}`);
  });
  return `https://wa.me/${digits}?text=${encodeURIComponent([heading, ...lines].join("\n"))}`;
}
