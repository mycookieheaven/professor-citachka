import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("cookieheaven home screen", () => {
  it("is quote-led rather than a biography", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { name: "COOKIE HEAVEN" })).toBeInTheDocument();
    expect(screen.getByText(/knowledge is the most valuable thing/i)).toBeInTheDocument();
    expect(screen.getByText(/trying to save cookie businesses/i)).toBeInTheDocument();
    expect(screen.getByText(/usually loved by the world/i)).toHaveClass("home-floating-quote");
    expect(screen.queryByText(/portrait of melissa/i)).not.toBeInTheDocument();
  });
  it("keeps the top screen personal and gives Instagram its own safe link", () => {
    const { container } = render(<HomePage />);
    const instagram = screen.getByRole("link", { name: /@cookieswpeanutbutter/i });
    expect(instagram).toHaveAttribute("href", "https://www.instagram.com/cookieswpeanutbutter/");
    /* The study app is not advertised on the top screen, so the check is scoped
       to the hero band rather than the whole render. */
    const hero = container.querySelector(".home-hero-band");
    expect(hero).not.toBeNull();
    expect(hero?.textContent ?? "").not.toMatch(/professor citachka/i);
  });

  it("shows the black pixel cat and cookie field", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector('img[src="/images/pixel-cat-cookie.svg"]')).toBeInTheDocument();
    /* Thirty, not sixty-four: each one animates and carries a shadow, and the field
       is decorative. The count is a paint-cost decision. */
    expect(container.querySelectorAll(".pixel-cookie")).toHaveLength(30);
  });
  it("gives every letter of the title its own span, and still names the words", () => {
    const { container } = render(<HomePage />);
    const letters = container.querySelectorAll(".home-main-title .home-title-letter");
    expect(letters).toHaveLength("COOKIE HEAVEN".replace(/ /g, "").length);
    expect(screen.getByRole("heading", { name: "COOKIE HEAVEN" })).toBeInTheDocument();
  });
  it("sends the cat along the top of the page, and keeps it out of the way of readers", () => {
    const { container } = render(<HomePage />);
    const patrol = container.querySelector(".home-cat-patrol");
    expect(patrol).not.toBeNull();
    expect(patrol).toHaveAttribute("aria-hidden", "true");
    expect(patrol?.querySelector(".home-cat-lane .cat-sprite")).not.toBeNull();
  });
  it("gives the cat a tail of its own, so it can wag", () => {
    const { container } = render(<HomePage />);
    const tail = container.querySelector(".pixel-cat-guardian .pixel-cat-tail");
    expect(tail).not.toBeNull();
    expect(tail).toHaveAttribute("aria-hidden", "true");
  });
  it("carries the small cookie game, closed, in the margin beside the hero", () => {
    const { container } = render(<HomePage />);
    const slot = container.querySelector(".home-hero-band .home-game-slot");
    expect(slot).not.toBeNull();
    expect(screen.getByRole("heading", { name: "cookie.io" })).toBeInTheDocument();
    /* Play is a link to the game's own page, not a button that plays in place. */
    expect(screen.getByRole("link", { name: "Play" })).toHaveAttribute("href", "/game");
    expect(slot?.querySelector("canvas")).toBeNull();
  });
  it("puts the section names in little clouds under the cat and cookie, across the page", () => {
    const { container } = render(<HomePage />);
    const characters = container.querySelector(".home-top-characters");
    const clouds = container.querySelector(".home-cloud-nav");
    const heroBand = container.querySelector(".home-hero-band");
    expect(characters).not.toBeNull();
    expect(clouds).not.toBeNull();
    expect(heroBand).not.toBeNull();
    expect(characters!.compareDocumentPosition(clouds!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(clouds!.compareDocumentPosition(heroBand!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const links = [...clouds!.querySelectorAll("a")];
    expect(links.map((link) => link.textContent)).toEqual(["Art", "Photography", "Music", "Prose", "Professor Citachka"]);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/art", "/photography", "/music", "/prose", "/professorcitachka"]);
    expect(clouds).toHaveAccessibleName("sections");
    /* The three-line side tab is gone for good. */
    expect(container.querySelector(".home-side-tabs")).toBeNull();
  });
});
