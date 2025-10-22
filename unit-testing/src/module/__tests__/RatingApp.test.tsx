import { render, screen, logRoles } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import RatingApp from "../RatingApp";

describe("check RatingApp component load", () => {
  test("header should be in the document", () => {
    const { container } = render(<RatingApp />);
    logRoles(container);
    const header = screen.getByRole("heading", { name: /reviews app/i });
    expect(header).toBeInTheDocument();
  });
});
