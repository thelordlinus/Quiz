export const CATEGORY_DEFINITIONS = [
  { key: "astronomy", label: "Astronomy", icon: "public", file: "./data/astronomy.js", expectedCount: 400 },
  { key: "biology", label: "Biology", icon: "biotech", file: "./data/biology.js", expectedCount: 400 },
  { key: "computer-science", label: "Computer Science", icon: "terminal", file: "./data/computer-science.js", expectedCount: 1000 },
  { key: "cultivation", label: "Cultivation", icon: "eco", file: "./data/cultivation-resources.js", expectedCount: 600 },
  { key: "foundedby", label: "Founded By", icon: "account_balance", file: "./data/founded-by.js", expectedCount: 600 },
  { key: "geography", label: "Geography", icon: "travel_explore", file: "./data/geography.js", expectedCount: 800 },
  { key: "invented", label: "Invented", icon: "lightbulb", file: "./data/invented-discovered.js", expectedCount: 200 },
  { key: "nepalculture", label: "Nepal Culture", icon: "temple_buddhist", file: "./data/nepal-culture.js", expectedCount: 200 },
  { key: "nepal-ithihas", label: "Nepal Ithihas", icon: "history_edu", file: "./data/nepal-ithihas.js", expectedCount: 200 },
  { key: "nicknames", label: "Nicknames", icon: "badge", file: "./data/nicknames-epithets.js", expectedCount: 200 },
  { key: "physics", label: "Physics", icon: "bolt", file: "./data/physics.js", expectedCount: 200 },
  { key: "science-tech", label: "Science & Tech", icon: "memory", file: "./data/science-tech.js", expectedCount: 200 },
  { key: "sports", label: "Sports", icon: "sports_cricket", file: "./data/sports.js", expectedCount: 200 },
  { key: "superlatives", label: "Superlatives", icon: "military_tech", file: "./data/superlatives.js", expectedCount: 200 }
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
