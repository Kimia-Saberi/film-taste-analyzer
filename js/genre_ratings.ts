import { readFile } from "node:fs/promises";

interface Film {
  title: string;
  year: number;
  rating: number | null;   // meine Letterboxd-Bewertung (0,5 bis 5), leer wenn nicht bewertet
  genres: string[];
  directors: string[];
  tmdb_rating: number;     // TMDb-Durchschnitt (0 bis 10)
}

const films: Film[] = JSON.parse(
  await readFile("data/processed/films_enriched.json", "utf-8")
);

// nur Filme, die ich bewertet habe
const rated = films.filter((f) => f.rating !== null);

// pro Genre: Summe und Anzahl meiner Bewertungen sammeln
const stats = new Map<string, { sum: number; count: number }>();
for (const film of rated) {
  for (const genre of film.genres) {
    const s = stats.get(genre) ?? { sum: 0, count: 0 };
    s.sum += film.rating!;
    s.count += 1;
    stats.set(genre, s);
  }
}

// Durchschnitt berechnen, nur Genres mit mindestens 10 Filmen, beste zuerst
const result = [...stats.entries()]
  .filter(([, s]) => s.count >= 10)
  .map(([genre, s]) => ({ genre, avg: s.sum / s.count, count: s.count }))
  .sort((a, b) => b.avg - a.avg);

console.log(`${rated.length} bewertete Filme`);
for (const r of result) {
  console.log(`${r.genre}: ${r.avg.toFixed(2)} Sterne (${r.count} Filme)`);
}

const anim = films.filter((f) => f.genres.includes("Animation"));
const animRated = anim.filter((f) => f.rating !== null);
console.log(`Animation gesamt: ${anim.length}, davon bewertet: ${animRated.length}`);
console.log(`Alle Filme: ${films.length}, davon bewertet: ${rated.length}`);