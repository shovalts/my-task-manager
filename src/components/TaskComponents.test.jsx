import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

describe('TaskForm', () => {
  it('calls onAddTask with input value when submitted', async () => {
    const mockAddTask = vi.fn();
    render(<TaskForm onAddTask={mockAddTask} />);

    const user = userEvent.setup();
    const input = screen.getByPlaceholderText(/add a new task/i);
    const button = screen.getByRole('button', { name: /add task/i });

    await user.type(input, 'New Test Task');
    await user.click(button);

    expect(mockAddTask).toHaveBeenCalledTimes(1);
    expect(mockAddTask).toHaveBeenCalledWith('New Test Task');
    expect(input.value).toBe('');
  });

  it('does not call onAddTask with empty input', async () => {
    const mockAddTask = vi.fn();
    render(<TaskForm onAddTask={mockAddTask} />);

    const user = userEvent.setup();
    const button = screen.getByRole('button', { name: /add task/i });

    await user.click(button);

    expect(mockAddTask).not.toHaveBeenCalled();
  });
});

describe('TaskItem', () => {
  it('toggles edit mode when Edit button is clicked', async () => {
    const task = { id: 1, text: 'Test Task', completed: false };
    const mockFunctions = {
      onToggleComplete: vi.fn(),
      onDelete: vi.fn(),
      onEditTask: vi.fn(),
    };

    render(
      <TaskItem
        task={task}
        onToggleComplete={mockFunctions.onToggleComplete}
        onDelete={mockFunctions.onDelete}
        onEditTask={mockFunctions.onEditTask}
      />
    );

    const user = userEvent.setup();
    const editButton = screen.getByRole('button', { name: /edit/i });

    await user.click(editButton);

    // After clicking edit, the input should be visible with the task text
    expect(screen.getByDisplayValue('Test Task')).toBeInTheDocument();
  });
});