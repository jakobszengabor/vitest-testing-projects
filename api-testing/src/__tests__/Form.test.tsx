import { logRoles, render, screen, cleanup } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import Form from "../components/Form";

export const getFormElements = () => {
  return {
    input: screen.getByRole("textbox", { name: /title/i }),
    submitBtn: screen.getByRole("button", { name: /add post/i }),
  };
};

describe("Form Component", () => {
  const mockSubmitFn = vi.fn();
  let user: UserEvent;
  const { container } = render(<Form onSubmit={mockSubmitFn} />);
  logRoles(container);

  beforeEach(() => {
    cleanup();
    user = userEvent.setup();
    mockSubmitFn.mockClear();
    render(<Form onSubmit={mockSubmitFn} />);
  });

  test("renders correctly", () => {
    const { input, submitBtn } = getFormElements();

    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("");
    expect(submitBtn).toBeInTheDocument();
  });

  test("updates input value on change", async () => {
    const { input } = getFormElements();
    await user.type(input, "Test input");
    expect(input).toHaveValue("Test input");
  });

  test("requires title input before submission", async () => {
    const { submitBtn } = getFormElements();
    await user.click(submitBtn);
    expect(mockSubmitFn).not.toHaveBeenCalled();
  });

  test("submits the form with correct data", async () => {
    const { input, submitBtn } = getFormElements();

    await user.type(input, "Test input");
    expect(input).toHaveValue("Test input");

    await user.click(submitBtn);
    expect(mockSubmitFn).toHaveBeenCalledWith({
      title: "Test input",
      likes: 0,
    });
  });

  test("clears input after submit", async () => {
    const { input, submitBtn } = getFormElements();
    await user.type(input, "Test input");
    await user.click(submitBtn);
    expect(input).toHaveValue("");
  });
});
