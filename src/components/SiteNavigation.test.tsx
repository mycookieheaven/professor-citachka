import { render, screen } from "@testing-library/react";
import { afterEach, vi } from "vitest";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

import { SiteNavigation } from "@/components/SiteNavigation";

afterEach(() => {
  pathname = "/";
});

/*
 * The header belongs to Professor Citachka's department only. The static export
 * serves every page with a trailing slash, so the browser reports "/prose/" and
 * "/", "/art/" and so on: comparing the unnormalised path used to miss every
 * exact-match list and the study header leaked onto the personal pages.
 */

describe("the Professor Citachka header stays off pages that are not hers", () => {
  it.each([
    "/", "/es/", "/ru/", "/art", "/art/", "/photography", "/photography/", "/music", "/music/",
    "/prose", "/prose/", "/game", "/game/", "/es/game/", "/ru/game/", "/professorcitachka", "/professorcitachka/",
  ])("renders nothing on %s", (route) => {
    pathname = route;
    const { container } = render(<SiteNavigation />);
    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole("link", { name: "Professor Citachka home" })).not.toBeInTheDocument();
  });

  it("renders the study header again on a department lesson, with a trailing slash", () => {
    pathname = "/learn/python/01/";
    const { container } = render(<SiteNavigation />);
    expect(container.querySelector(".global-study-header")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Professor Citachka home" })).toBeInTheDocument();
  });

  it("renders the study header on a subject room", () => {
    pathname = "/subjects/linux/";
    const { container } = render(<SiteNavigation />);
    expect(container.querySelector(".global-study-header")).not.toBeNull();
  });
});
