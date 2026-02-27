// components/Board.jsx


import Column from "./Column/Column";
import boardData from "./data/boardData";

const Board = () => {
  return (
    <div className="board">
      {boardData.map(col => (
        <Column key={col.id} column={col} />
      ))}
    </div>
  );
};

export default Board;