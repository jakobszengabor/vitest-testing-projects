import { render, screen, logRoles } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import Form from "../Form";
import userEvent from "@testing-library/user-event";
import List from "../List";

describe("form should be rendered", () => {
  const user = userEvent.setup();
  const mockOnSubmit = vi.fn();
  beforeEach(() => {
    mockOnSubmit.mockClear();
  });
  test("email input should be rendered", async () => {
    const { container } = render(<Form onSubmit={() => {}} />);
    logRoles(container);

    const emailInputElement = screen.getByLabelText(/email/i);
    expect(emailInputElement).toBeInTheDocument();
    expect(emailInputElement).toHaveValue("");
    expect(emailInputElement).toBeRequired();

    await user.type(emailInputElement, "test@test.com");
    expect(emailInputElement).toHaveValue("test@test.com");
  });

  test("rating input should be rendered", async () => {
    render(<Form onSubmit={mockOnSubmit} />);

    const ratingInputElement = screen.getByLabelText(/rating/i);
    expect(ratingInputElement).toBeInTheDocument();
    expect(ratingInputElement).toHaveValue("");
    expect(ratingInputElement).toBeRequired();

    const selectOptionElement = screen.getByRole("option", { name: /select rating/i });
    expect(selectOptionElement).toBeInTheDocument();
    expect(selectOptionElement).toHaveValue("");

    const ratings = [1, 2, 3, 4, 5];

    for (const element of ratings) {
      const pluralCase = element === 1 ? "" : "s";
      const optionValue = `${element} star${pluralCase}`;
      const selectOption = screen.getByRole("option", { name: optionValue });
      expect(selectOption).toBeDefined();
      await user.selectOptions(ratingInputElement, optionValue);
    }
  });

  test("your review input should be rendered", async () => {
    render(<Form onSubmit={mockOnSubmit} />);

    const yourReviewInputElement = screen.getByLabelText(/your review/i);
    expect(yourReviewInputElement).toBeInTheDocument();
    expect(yourReviewInputElement).toHaveValue("");
    expect(yourReviewInputElement).toBeRequired();

    await user.type(yourReviewInputElement, "lorem ipsum dolor sit ament");
    expect(yourReviewInputElement).toHaveValue("lorem ipsum dolor sit ament");
  });

  test("should show error message when review less then 10 characters long", async () => {
    render(<Form onSubmit={mockOnSubmit} />);
    const emailInputElement = screen.getByLabelText(/email/i);
    const ratingInputElement = screen.getByLabelText(/rating/i);
    const yourReviewInputElement = screen.getByLabelText(/your review/i);
    const submitButton = screen.getByRole("button", { name: /submit review/i });

    await user.type(emailInputElement, "test@test.com");
    await user.selectOptions(ratingInputElement, "2 stars");
    await user.type(yourReviewInputElement, "short");
    await user.click(submitButton);

    const errorMessage = screen.getByText(/Review must be at least 10 characters long/i);
    expect(errorMessage).toBeInTheDocument();
  });

  test("should show review list after submit the form", async () => {
    render(<Form onSubmit={mockOnSubmit} />);
    const emailInputElement = screen.getByLabelText(/email/i);
    const ratingInputElement = screen.getByLabelText(/rating/i);
    const yourReviewInputElement = screen.getByLabelText(/your review/i);
    const submitButton = screen.getByRole("button", { name: /submit review/i });
    const newReview = { email: "text@test.com", rating: "1", text: "more than 10 char string" };

    await user.type(emailInputElement, newReview.email);
    await user.selectOptions(ratingInputElement, "1 star");
    await user.type(yourReviewInputElement, newReview.text);
    await user.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    expect(mockOnSubmit).toHaveBeenCalledWith(newReview);

    render(<List reviews={[newReview]} />);
    const newReviewEmail = screen.getByText(newReview.email);
    expect(newReviewEmail).toBeInTheDocument();
    const newReviewRating = screen.getByText(/⭐/i);
    expect(newReviewRating).toBeInTheDocument();
    const newReviewText = screen.getByText(newReview.text);
    expect(newReviewText).toBeInTheDocument();

    expect(emailInputElement).toHaveValue("");
    expect(ratingInputElement).toHaveValue("");
    expect(yourReviewInputElement).toHaveValue("");
  });

  test("submit button should be rendered", () => {
    render(<Form onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByRole("button", { name: /submit review/i });
    expect(submitButton).toBeInTheDocument();
  });
});
