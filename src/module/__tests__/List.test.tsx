import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import List from "../List";
import type { Review } from "../RatingApp";

describe("list component should be rendered", () => {
  const review: Review = { email: "test@test.com", rating: "5", text: "review description" };

  test("list header should be rendered", () => {
    render(<List reviews={[review]} />);
    const header = screen.getByRole("heading", { name: /reviews/i, level: 2 });
    expect(header).toBeInTheDocument();
  });
});
