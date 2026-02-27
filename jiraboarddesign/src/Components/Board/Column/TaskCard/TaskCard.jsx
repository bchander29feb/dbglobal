// components/TaskCard.jsx
const TaskCard = ({ task }) => {
  return (
    <div className="task_card_wrapper">
      <div className="task_card">
      <h4>{task.title}</h4>
      <p>{task.id}</p>

      <div className="task_footer">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <img src={task.assignee} className="avatar_sm" />
      </div>
    </div>
    </div>
  );
};

export default TaskCard;
