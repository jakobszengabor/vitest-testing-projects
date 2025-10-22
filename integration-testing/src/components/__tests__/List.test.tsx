import { render, screen } from "@testing-library/react";
import { describe, expect, vi, test } from "vitest";
import userEvent, { UserEvent } from "@testing-library/user-event";
import type { Item } from "../../utils";
import List from "../List";

vi.mock("../components/ItemCard", () => {
  return {
    default: () => <article>Item Card</article>,
  };
});

describe("list component", () => {
  const mockItems: Item[] = [
    { id: "1", title: "Test Item 1", description: "Content 1", category: "urgent" },
    { id: "2", title: "Test Item 2", description: "Content 2", category: "urgent" },
  ];

  const mockOnDelete = vi.fn();

  test("list component should be rendered", () => {
    render(<List items={mockItems} onDelete={mockOnDelete} />);
    const listHeader = screen.getByRole("heading", { name: /flow board/i, level: 2 });
    expect(listHeader).toBeInTheDocument();
  });

  test("renders the correct number of ItemCards", () => {
    render(<List items={mockItems} onDelete={mockOnDelete} />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(2);
  });

  test("renders empty grid when items not provided", () => {
    render(<List items={[]} onDelete={mockOnDelete} />);
    const cards = screen.queryByRole("article");
    expect(cards).not.toBeInTheDocument();
  });

  test("ALTERNATIVE : renders the correct number of ItemCards", () => {
    const { getAllByRole } = render(<List items={mockItems} onDelete={mockOnDelete} />);
    const cards = getAllByRole("article");
    expect(cards).toHaveLength(2);
  });

  test("ALTERNATIVE : renders empty grid when items not provided", () => {
    const { queryByRole, queryAllByRole } = render(<List items={[]} onDelete={mockOnDelete} />);
    const cards = queryByRole("article");
    const cardsAll = queryAllByRole("article");
    expect(cards).not.toBeInTheDocument();
    expect(cardsAll).toHaveLength(0);
  });
});
