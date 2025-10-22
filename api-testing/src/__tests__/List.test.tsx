import { logRoles, render, screen, cleanup } from "@testing-library/react";
import List from "../components/List";
import { type Post } from "../hooks/usePosts";

const mockPosts: Post[] = [
  {
    id: "1",
    title: "Test post title 1",
    likes: 0,
  },
  {
    id: "2",
    title: "Test post title 2",
    likes: 0,
  },
];

describe("List Component", () => {
  const mockDOnDelete = vi.fn();
  const mockOnLike = vi.fn();

  const { container } = render(<List onDelete={mockDOnDelete} onLike={mockOnLike} posts={mockPosts} />);
  logRoles(container);

  beforeEach(() => {
    cleanup();
    mockDOnDelete.mockClear();
    mockOnLike.mockClear();
  });

  test("renders correct number of articles", () => {
    render(<List onDelete={mockDOnDelete} onLike={mockOnLike} posts={mockPosts} />);
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  test("renders empty list when no posts provided", () => {
    render(<List onDelete={mockDOnDelete} onLike={mockOnLike} posts={[]} />);
    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });
});
