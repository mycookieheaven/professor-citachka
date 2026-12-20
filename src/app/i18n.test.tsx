import { render, screen } from "@testing-library/react";
import EsPage from "@/app/es/page";
import RuPage from "@/app/ru/page";
import { LOCALES, loadDictionary } from "@/lib/i18n";

/*
 * The homepage exists in three languages. These tests exist to catch the two
 * failure modes that make a translated page worse than no translation: a locale
 * that silently falls back to English, and a translation that is missing pieces.
 */

const ENGLISH_ONLY = [
  /i love the world/i,
  /knowledge is its most powerful tool/i,
  /knowledge is the most valuable thing/i,
  /trying to save cookie businesses/i,
];

describe("Spanish homepage at /es", () => {
  it("is written in Spanish, in its own language attribute", () => {
    const { container } = render(<EsPage />);
    const main = container.querySelector("main.home");
    expect(main).toHaveAttribute("lang", "es");
    expect(screen.getByRole("heading", { name: "COOKIE HEAVEN" })).toBeVisible();
    expect(screen.getByText(/amo el mundo/i)).toBeVisible();
  });

  it("does not leave English copy standing in for a translation", () => {
    const { container } = render(<EsPage />);
    const text = container.textContent ?? "";
    for (const phrase of ENGLISH_ONLY) {
      expect(text).not.toMatch(phrase);
    }
  });

  it("shows the section names as Spanish clouds, with the study link among them", () => {
    const { container } = render(<EsPage />);
    const links = [...(container.querySelectorAll(".home-cloud-nav a"))];
    expect(links.map((a) => a.textContent)).toEqual(["Arte", "Fotografía", "Música", "Prosa", "Professor Citachka"]);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["/art", "/photography", "/music", "/prose", "/professorcitachka"]);
    /* The study app is only a name in the clouds; the hero copy stays personal. */
    const hero = container.querySelector(".home-hero-band");
    expect(hero?.textContent ?? "").not.toMatch(/professor citachka/i);
    expect(screen.getByRole("link", { name: /@cookieswpeanutbutter/i })).toHaveAttribute("href", "https://www.instagram.com/cookieswpeanutbutter/");
  });

  it("marks Spanish as the current language", () => {
    render(<EsPage />);
    const back = screen.getByRole("link", { name: "Español" });
    expect(back).toHaveAttribute("aria-current", "page");
  });

  it("offers the game in Spanish rather than leaving the English rules standing", () => {
    render(<EsPage />);
    expect(screen.getByRole("link", { name: "Jugar" })).toBeInTheDocument();
    expect(screen.queryByText(/Eat the crumbs/i)).not.toBeInTheDocument();
  });
});

describe("Russian homepage at /ru", () => {
  it("is written in Russian, in its own language attribute", () => {
    const { container } = render(<RuPage />);
    const main = container.querySelector("main.home");
    expect(main).toHaveAttribute("lang", "ru");
    expect(screen.getByRole("heading", { name: "COOKIE HEAVEN" })).toBeVisible();
    expect(screen.getByText(/я люблю мир/i)).toBeVisible();
  });

  it("does not leave English copy standing in for a translation", () => {
    const { container } = render(<RuPage />);
    const text = container.textContent ?? "";
    for (const phrase of ENGLISH_ONLY) {
      expect(text).not.toMatch(phrase);
    }
  });

  it("shows the section names as Russian clouds, with the study link among them", () => {
    const { container } = render(<RuPage />);
    const links = [...(container.querySelectorAll(".home-cloud-nav a"))];
    expect(links.map((a) => a.textContent)).toEqual(["Творчество", "Фотография", "Музыка", "Проза", "Профессор Цитачка"]);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["/art", "/photography", "/music", "/prose", "/professorcitachka"]);
    /* The study app is only a name in the clouds; the hero copy stays personal. */
    const hero = container.querySelector(".home-hero-band");
    expect(hero?.textContent ?? "").not.toMatch(/профессор цитачка/i);
    expect(screen.getByRole("link", { name: /@cookieswpeanutbutter/i })).toHaveAttribute("href", "https://www.instagram.com/cookieswpeanutbutter/");
  });

  it("marks Russian as the current language", () => {
    render(<RuPage />);
    expect(screen.getByRole("link", { name: "Русский" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("offers the game in Russian rather than leaving the English rules standing", () => {
    render(<RuPage />);
    expect(screen.getByRole("link", { name: "Играть" })).toBeInTheDocument();
    expect(screen.queryByText(/Eat the crumbs/i)).not.toBeInTheDocument();
  });
});

describe("every locale is complete", () => {
  it("does not put em or en dashes in any translated site copy", () => {
    for (const locale of LOCALES) {
      const copy = JSON.stringify(loadDictionary(locale));
      expect(copy).not.toContain("—");
      expect(copy).not.toContain("–");
    }
  });

  it("has the same number of About paragraphs, so no text was dropped", () => {
    const counts = LOCALES.map((locale) => loadDictionary(locale).about.paragraphs.length);
    expect(new Set(counts).size).toBe(1);
    expect(counts[0]).toBeGreaterThan(2);
  });

  it("carries the whole game in every locale, including the cookie names", () => {
    for (const locale of LOCALES) {
      const game = loadDictionary(locale).game;
      const strings = [
        game.title,
        game.tagline,
        game.hint,
        game.keys,
        game.play,
        game.pause,
        game.resume,
        game.restart,
        game.score,
        game.time,
        game.size,
        game.best,
        game.board,
        game.you,
        game.danger,
        game.snack,
        game.over,
        game.overText,
        game.paused,
        game.pausedHint,
        game.opensFullScreen,
        game.backHome,
        game.fullscreen,
        game.playing,
      ];
      for (const value of strings) {
        expect(typeof value).toBe("string");
        expect(value.trim().length).toBeGreaterThan(0);
      }
      expect(game.names).toHaveLength(9);
      for (const name of game.names) expect(name.trim().length).toBeGreaterThan(0);
    }
  });

  it("has a shared brand title and distinct translated philosophical copy in every locale", () => {
    const titles = LOCALES.map((locale) => loadDictionary(locale).hero.title);
    expect(new Set(titles)).toEqual(new Set(["COOKIE HEAVEN"]));
    for (const locale of LOCALES) {
      const dict = loadDictionary(locale);
      // Every string that shows on the page must actually carry words.
      const strings = [
        dict.hero.title,
        dict.hero.lede,
        dict.hero.enter,
        dict.hero.aboutCta,
        dict.hero.catAlt,
        dict.hero.byline,
        dict.hero.worldQuote,
        dict.hero.quote,
        dict.hero.cookieBusinesses,
        dict.about.heading,
        dict.aboutNote.prefix,
        dict.aboutNote.link,
        dict.art.title,
        dict.art.note,
        dict.art.empty,
        dict.photography.title,
        dict.photography.note,
        dict.photography.empty,
        dict.music.title,
        dict.music.notePrefix,
        dict.music.empty,
        dict.music.listen,
        dict.nav.about,
        dict.nav.art,
        dict.nav.photography,
        dict.nav.music,
        dict.nav.study,
        dict.nav.language,
      ];
      for (const value of strings) {
        expect(typeof value).toBe("string");
        expect(value.trim().length).toBeGreaterThan(0);
      }
      for (const paragraph of dict.about.paragraphs) {
        expect(paragraph.trim().length).toBeGreaterThan(20);
      }
    }
  });
});
