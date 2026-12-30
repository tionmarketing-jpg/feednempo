import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import newYearVideoHd from "@/assets/nempo-slide-29-video-hd.mp4.asset.json";
import { Index } from "@/routes/index";

// Slide New Year: tiap nama berada di bawah orangnya, jadi urutannya mengikuti posisi foto dari kiri ke kanan.
describe("New Year slide performers", () => {
  it("names the five performers once each, in photo order, with no Saduli logo", () => {
    render(<Index selectedSlide={29} />);
    const list = screen.getByRole("list", { name: "Pengisi acara" });
    const names = within(list).getAllByRole("listitem").map((li) => li.textContent || li.querySelector("img")?.alt);
    expect(names).toEqual(["MC Aksal", "Saduli Ragap", "Banai", "Radjata", "DJ Dityar"]);
    expect(screen.queryByAltText("Saduli Ragap Entertainment")).toBeNull();
  });

  it("plays the animated version on the slide and offers the high-resolution file as the download", () => {
    const { container } = render(<Index selectedSlide={29} />);
    const src = container.querySelector("video")?.getAttribute("src");
    expect(src).toMatch(/\.mp4$/);
    const link = screen.getByRole("link", { name: "Download video" });
    expect(link.getAttribute("href")).toBe(newYearVideoHd.url);
    expect(src).not.toBe(newYearVideoHd.url);
    expect(link.getAttribute("download")).toBe("nempo-slide-29.mp4");
  });
});
