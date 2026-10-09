import config from "@/data/notes.json";

// Edit data/notes.json to change the notes page. Every field is optional;
// notes missing a title or content are skipped.
const defaults = {
  pageTitle: "Notes",
  heading: "Vaishy's Notes",
  subtitle: "",
};

const isText = (value) => typeof value === "string" && value.trim() !== "";

const notes = (Array.isArray(config.notes) ? config.notes : []).filter((note, index) => {
  const valid = note && isText(note.title) && isText(note.content);
  if (!valid && process.env.NODE_ENV !== "production") {
    console.warn(`data/notes.json: skipping note #${index + 1}, it needs a "title" and "content".`);
  }
  return valid;
});

const notesConfig = {
  pageTitle: isText(config.pageTitle) ? config.pageTitle : defaults.pageTitle,
  heading: isText(config.heading) ? config.heading : defaults.heading,
  subtitle: isText(config.subtitle) ? config.subtitle : defaults.subtitle,
  notes,
};

export default notesConfig;
