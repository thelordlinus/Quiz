export const CATEGORY_DEFINITIONS = [
  { key: "astronomy", label: "Astronomy", icon: "public", file: "./data/astronomy.js" },
  { key: "biology", label: "Biology", icon: "biotech", file: "./data/biology.js" },
  { key: "computer-science", label: "Computer Science", icon: "terminal", file: "./data/computer-science.js" },
  { key: "cultivation", label: "Cultivation", icon: "eco", file: "./data/cultivation-resources.js" },
  { key: "foundedby", label: "Founded By", icon: "account_balance", file: "./data/founded-by.js" },
  { key: "geography", label: "Geography", icon: "travel_explore", file: "./data/geography.js" },
  { key: "invented", label: "Invented", icon: "lightbulb", file: "./data/invented-discovered.js" },
  { key: "nepalculture", label: "Nepal Culture", icon: "temple_buddhist", file: "./data/nepal-culture.js" },
  { key: "nepal-ithihas", label: "Nepal Ithihas", icon: "history_edu", file: "./data/nepal-ithihas.js" },
  { key: "nicknames", label: "Nicknames", icon: "badge", file: "./data/nicknames-epithets.js" },
  { key: "physics", label: "Physics", icon: "bolt", file: "./data/physics.js" },
  { key: "science-tech", label: "Science & Tech", icon: "memory", file: "./data/science-tech.js" },
  { key: "sports", label: "Sports", icon: "sports_cricket", file: "./data/sports.js" },
  { key: "superlatives", label: "Superlatives", icon: "military_tech", file: "./data/superlatives.js" }
];

export async function loadAllCategories() {
  const categoryMap = {};
  const loadedStatus = {};

  await Promise.all(
    CATEGORY_DEFINITIONS.map(async (def) => {
      try {
        const mod = await import(def.file);
        const list = Array.isArray(mod?.questions) ? mod.questions : [];
        categoryMap[def.key] = list;
        loadedStatus[def.key] = { loaded: true, count: list.length };
      } catch (err) {
        console.warn(`Failed to load ${def.file}:`, err);
        categoryMap[def.key] = [];
        loadedStatus[def.key] = { loaded: false, count: 0 };
      }
    })
  );

  return { categoryMap, loadedStatus };
}