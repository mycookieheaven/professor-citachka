import Link from "next/link";
import { CookieIoGame } from "@/components/CookieIoGame";
import { GAME_PATHS, LOCALES, LOCALE_NAMES, LOCALE_PATHS, type Dictionary, type Locale } from "@/lib/i18n";

/** A deliberately abundant, deterministic cookie field; positions never jump between renders. */
const PIXEL_COOKIES = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: 2 + ((index * 37) % 96),
  top: 2 + ((index * 53) % 94),
  scale: 0.38 + ((index * 19) % 58) / 100,
  delay: -(index * 0.73),
  duration: 8.5 + ((index * 13) % 47) / 10,
  driftX: -34 + ((index * 29) % 69),
  driftY: -48 + ((index * 41) % 97),
  turn: -18 + ((index * 17) % 37),
}));

export function HomeContent({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <main className="home" id="main-content" lang={dict.htmlLang}>
      <div className="pixel-cookie-field" aria-hidden="true">
        {PIXEL_COOKIES.map((cookie) => <span className="pixel-cookie" key={cookie.id} style={{ left: `${cookie.left}%`, top: `${cookie.top}%`, transform: `scale(${cookie.scale})`, animationDelay: `${cookie.delay}s`, animationDuration: `${cookie.duration}s`, "--cookie-drift-x": `${cookie.driftX}px`, "--cookie-drift-y": `${cookie.driftY}px`, "--cookie-turn": `${cookie.turn}deg` } as React.CSSProperties} />)}
      </div>
      <div className="home-inner">
        {/* The cat walks the width of the page and back, forever, above the title. */}
        <div className="home-cat-patrol" aria-hidden="true">
          <span className="home-cat-lane">
            <span className="cat-sprite" />
          </span>
        </div>
        {/* Split into letters so a hover can light them one at a time. The
            accessible name is unchanged: spans concatenate to the same words. */}
        <h1 className="home-main-title" id="home-title" style={{ "--title-letters": Array.from(dict.hero.title).length } as React.CSSProperties}>
          <span className="home-title-text">
            {Array.from(dict.hero.title).map((letter, index) =>
              letter === " " ? (
                " "
              ) : (
                <span key={`${letter}-${index}`} className="home-title-letter" style={{ "--letter-index": index } as React.CSSProperties}>{letter}</span>
              ),
            )}
          </span>
        </h1>
        <div className="home-top-characters" aria-hidden="true">
          <div className="pixel-smile-cookie-field">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pixel-smile-cookie pixel-smile-cookie-one" src="/images/pixel-smile-cookie.svg" alt="" width={160} height={160} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pixel-smile-cookie pixel-smile-cookie-two" src="/images/pixel-smile-cookie.svg" alt="" width={160} height={160} />
          </div>
          <div className="pixel-cat-guardian">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pixel-cat-cookie.svg" alt="" width={288} height={288} />
            {/* Its own sprite, so the tail can wag without the cat being redrawn. */}
            <span className="pixel-cat-tail" aria-hidden="true" />
          </div>
        </div>
        {/* The sections as little clouds under the cat and cookie, in the title face.
            They replace the old three-line side tab completely. */}
        <nav className="home-cloud-nav" aria-label={dict.nav.sideTab}>
          <Link href="/art">{dict.nav.art}</Link>
          <Link href="/photography">{dict.nav.photography}</Link>
          <Link href="/music">{dict.nav.music}</Link>
          <Link href="/prose">{dict.nav.prose}</Link>
          <Link href="/professorcitachka">{dict.nav.study}</Link>
        </nav>
        <div className="home-hero-band">
          <section className="home-hero home-hero-solo" aria-labelledby="home-title">
            <div className="home-hero-copy">
              <p className="home-byline">{dict.hero.byline}</p>
              <a className="home-instagram" href="https://www.instagram.com/cookieswpeanutbutter/" target="_blank" rel="noopener noreferrer">{dict.hero.instagram} · @cookieswpeanutbutter <span aria-hidden="true">↗</span></a>
              <p className="home-lede">{dict.hero.lede}</p>
              <blockquote className="cookie-quote">“{dict.hero.quote}”</blockquote>
              <p className="cookie-business-line">{dict.hero.cookieBusinesses}</p>
              <div className="home-actions" aria-hidden="true" />
              <nav className="home-languages" aria-label={dict.nav.language}>
                {LOCALES.map((option) => <Link key={option} href={LOCALE_PATHS[option]} lang={option} hrefLang={option} aria-current={option === locale ? "page" : undefined} className={option === locale ? "is-current" : undefined}>{LOCALE_NAMES[option]}</Link>)}
              </nav>
            </div>
            <aside className="home-floating-quote">{dict.hero.worldQuote}</aside>
          </section>
          {/* The game sits in the empty margin beside the hero on a wide screen, and
              below it on anything narrower. It is an aside, so it comes after the
              words in reading order however it is placed on the glass. */}
          <aside className="home-game-slot">
            {/* The window does not play: it opens the stage. */}
            <CookieIoGame labels={dict.game} gameHref={GAME_PATHS[locale]} />
          </aside>
        </div>
      </div>
    </main>
  );
}
