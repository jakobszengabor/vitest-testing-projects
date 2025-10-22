import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import List from "../List";
import type { Review } from "../RatingApp";

const mockReviews: Review[] = [
  { email: "test@test.com", rating: "5", text: "review description" },
  { email: "tes2t@test.com", rating: "3", text: "review description second" },
];

describe("list component should be rendered", () => {
  test("list header should be rendered", () => {
    render(<List reviews={mockReviews} />);
    const header = screen.getByRole("heading", { name: /reviews/i, level: 2 });
    expect(header).toBeInTheDocument();
  });

  test("display 'No reviews yet' when reviews array is empty", () => {
    render(<List reviews={[]} />);
    const noReviewsMessage = screen.getByText(/no reviews yet/i);
    expect(noReviewsMessage).toBeInTheDocument();
  });
});
