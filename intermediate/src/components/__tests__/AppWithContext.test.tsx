import { render, screen } from "@testing-library/react";
import userEvent, { UserEvent } from "@testing-library/user-event";
import { FlowProvider } from "../../FlowContext";
import AppWithContext from "../../AppWithContext";

const formElements = () => {
  return {
    formHeader: screen.getByRole("heading", { name: /add new task/i, level: 2 }),
    titleLabel: screen.getByLabelText(/title/i),
    descriptionLabel: screen.getByLabelText(/description/i),
    categoryLabel: screen.getByLabelText(/category/i),
    addTaskButton: screen.getByRole("button", { name: /add task/i }),
  };
};

const customRenderAppWithContext = () => {
  return render(
    <FlowProvider>
      <AppWithContext />
    </FlowProvider>
  );
};

const addTestItem = async (user: UserEvent) => {
  const { titleLabel, descriptionLabel, categoryLabel, addTaskButton } = formElements();
  await user.type(titleLabel, "Test Item");
  await user.type(descriptionLabel, "Test Content");
  await user.selectOptions(categoryLabel, "urgent");
  await user.click(addTaskButton);
};

describe("AppWithContext Component", () => {
  let user: UserEvent;

  beforeEach(() => {
    vi.clearAllMocks();
    user = userEvent.setup();
    customRenderAppWithContext();
  });

  test("renders heading and form element", () => {
    expect(screen.getByRole("heading", { name: /focus flow/i, level: 1 })).toBeInTheDocument();

    const elements = formElements();
    Object.values(elements).forEach((element) => {
      expect(element).toBeInTheDocument();
    });
  });

  test("handles adding an item", async () => {
    const cardsBefore = screen.queryAllByRole("article");
    expect(cardsBefore).toHaveLength(0);

    await addTestItem(user);

    const cardsAfter = screen.getAllByRole("article");
    expect(cardsAfter).toHaveLength(1);

    expect(screen.getByText("Test Item")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
    expect(screen.getByText("urgent")).toBeInTheDocument();
  });
  test("handles deleting an item", async () => {
    await addTestItem(user);
    const deleteButton = screen.getByRole("button", { name: /delete/i });
    expect(deleteButton).toBeInTheDocument();

    await user.click(deleteButton);

    expect(screen.queryByText("Test Item")).not.toBeInTheDocument();
    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });
});
