import TaskCard from "./TaskCard/TaskCard";



const Column = ({ column }) => {
  return (
    <div
      className="column"
      style={{ backgroundColor: column.color }}
    >
      <div className="column_header">
        <h3 className="column_header_title">{column.title} ({column.tasks.length})</h3>
        <span>•••</span>
      </div>

      {column.tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      
      ))}
    </div>
  );
};

export default Column;
