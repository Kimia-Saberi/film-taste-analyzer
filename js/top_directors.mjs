import { readFile } from "node:fs/promises";

const text = await readFile("data/processed/films_enriched.json", "utf-8");
const films = JSON.parse(text);

const counts = new Map();
for (const film of films) {
  for (const director of film.directors) {
    counts.set(director, (counts.get(director) ?? 0) + 1);
  }
}

const top5 = [...counts.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5);

console.log(`${films.length} Filme geladen`);
for (const [name, count] of top5) {
  console.log(`${name}: ${count} Filme`);
}