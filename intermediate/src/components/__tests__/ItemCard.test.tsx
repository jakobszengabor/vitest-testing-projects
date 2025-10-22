import { render, screen } from "@testing-library/react";
import { describe, expect, vi, test } from "vitest";
import userEvent, { UserEvent } from "@testing-library/user-event";
import type { Item } from "../../utils";
import ItemCard from "../ItemCard";

describe("ItemCard component", () => {
  const user: UserEvent = userEvent.setup();

  const mockProps = {
    id: "1",
    title: "New Task",
    description: "New Description",
    category: "urgent",
    onDelete: vi.fn(),
  };

  test("should render the component", () => {
    render(<ItemCard {...mockProps} />);
    const itemCardHeader = screen.getByRole("heading", { name: mockProps.title, level: 3 });
    expect(itemCardHeader).toBeInTheDocument();

    const itemCardDescription = screen.getByText(mockProps.description);
    expect(itemCardDescription).toBeInTheDocument();

    const itemCardCategory = screen.getByText(mockProps.category);
    expect(itemCardCategory).toBeInTheDocument();
  });

  test("calls on delete when delete button is clicked", async () => {
    render(<ItemCard {...mockProps} />);
    const deleteButton = screen.getByRole("button", { name: `Delete task: 1` });
    expect(deleteButton).toBeInTheDocument();

    await user.click(deleteButton);
    expect(mockProps.onDelete).toBeCalledWith("1");
  });
});
