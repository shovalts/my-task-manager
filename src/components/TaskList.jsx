import TaskItem from './TaskItem';

export default function TaskList({ tasks, onDeleteTask, onToggleComplete, onEditTask }) {
  if (tasks.length === 0) {
    return <div className="empty-state">No tasks yet. Add one to get started!</div>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
          onToggleComplete={onToggleComplete}
          onEditTask={onEditTask}
        />
      ))}
    </ul>
  );
}
