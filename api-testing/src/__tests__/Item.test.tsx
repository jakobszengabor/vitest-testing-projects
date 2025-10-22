import { logRoles, render, screen, cleanup } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import Item from "../components/Item";
import { Post } from "../hooks/usePosts";

export const getFormElements = () => {
  return {
    input: screen.getByRole("textbox", { name: /title/i }),
    submitBtn: screen.getByRole("button", { name: /add post/i }),
  };
};

const mockPost: Post = {
  id: "1",
  title: "Test post title 1",
  likes: 0,
};

describe("Item Component", () => {
  const mockDOnDelete = vi.fn();
  const mockOnLike = vi.fn();
  let user: UserEvent;
  const { container } = render(<Item onDelete={mockDOnDelete} onLike={mockOnLike} post={mockPost} />);
  logRoles(container);

  beforeEach(() => {
    cleanup();
    user = userEvent.setup();
    vi.clearAllMocks();
    render(<Item onDelete={mockDOnDelete} onLike={mockOnLike} post={mockPost} />);
  });

  test("renders correctly", () => {
    expect(screen.getByRole("heading", { name: mockPost.title })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: `👍 ${mockPost.likes}` })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /delete/i })).toBeInTheDocument();
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  test("calls onLike function when like button clicked", async () => {
    await user.click(screen.getByRole("button", { name: `👍 ${mockPost.likes}` }));
    expect(mockOnLike).toHaveBeenCalledTimes(1);
    expect(mockOnLike).toHaveBeenCalledWith(mockPost.id);
  });

  test("calls delete function when delete button clicked", async () => {
    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(mockDOnDelete).toHaveBeenCalledTimes(1);
  });
});
