import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";

// Slide New Year: kelima nama pengisi tampil rata dalam satu daftar, tanpa logo Saduli.
describe("New Year slide performers", () => {
  it("lists the five performers in order with no Saduli logo", () => {
    render(<Index selectedSlide={29} />);
    const names = screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(names.slice(1, 6)).toEqual(["Saduli Ragap", "Radjata", "DJ Dityar", "MC Aksal", "Banai"]);
    expect(screen.queryByAltText("Saduli Ragap Entertainment")).toBeNull();
  });
});
