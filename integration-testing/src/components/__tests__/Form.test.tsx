import { render, screen, logRoles } from "@testing-library/react";
import { describe, expect, vi, test } from "vitest";
import userEvent, { UserEvent } from "@testing-library/user-event";
import Form from "../Form";

const formElements = () => {
  return {
    formHeader: screen.getByRole("heading", { name: /add new task/i, level: 2 }),
    titleLabel: screen.getByLabelText(/title/i),
    descriptionLabel: screen.getByLabelText(/description/i),
    categoryLabel: screen.getByLabelText(/category/i),
    addTaskButton: screen.getByRole("button", { name: /add task/i }),
    optionValue: ["select category", "urgent", "important", "normal", "low"],
  };
};

describe("form component", () => {
  const mockOnSubmit = vi.fn();
  let user: UserEvent;

  beforeEach(() => {
    mockOnSubmit.mockClear();
    user = userEvent.setup();
    const { container } = render(<Form onSubmit={mockOnSubmit} />);
    logRoles(container);
  });

  test("renders form with empty fields initially", () => {
    const { formHeader, titleLabel, descriptionLabel, categoryLabel, addTaskButton, optionValue } = formElements();
    expect(formHeader).toBeInTheDocument();

    expect(titleLabel).toBeInTheDocument();
    expect(titleLabel).toHaveValue("");

    expect(descriptionLabel).toBeInTheDocument();
    expect(descriptionLabel).toHaveValue("");

    expect(categoryLabel).toBeInTheDocument();
    expect(categoryLabel).toHaveValue("");

    expect(addTaskButton).toBeInTheDocument();

    for (const value of optionValue) {
      const optionElement = screen.getByRole("option", { name: new RegExp(value, "i") });
      if (value === "select category") {
        expect(optionElement).toHaveValue("");
      } else {
        expect(optionElement).toHaveValue(value);
      }
    }
  });

  test("renders form with empty fields initially", async () => {
    const { titleLabel, descriptionLabel, categoryLabel, addTaskButton } = formElements();
    await user.type(titleLabel, "New Task");
    await user.type(descriptionLabel, "New Description");
    await user.selectOptions(categoryLabel, "urgent");
    await user.click(addTaskButton);

    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: "New Task",
      description: "New Description",
      category: "urgent",
    });
  });

  test("validates required fields", async () => {
    const { addTaskButton } = formElements();
    await user.click(addTaskButton);
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  test("clears form after successful submission", async () => {
    const { titleLabel, descriptionLabel, categoryLabel, addTaskButton } = formElements();

    await user.type(titleLabel, "New Task");
    await user.type(descriptionLabel, "New Description");
    await user.selectOptions(categoryLabel, "urgent");
    await user.click(addTaskButton);

    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: "New Task",
      description: "New Description",
      category: "urgent",
    });

    expect(titleLabel).toHaveValue("");
    expect(descriptionLabel).toHaveValue("");
    expect(categoryLabel).toHaveValue("");
  });
});
