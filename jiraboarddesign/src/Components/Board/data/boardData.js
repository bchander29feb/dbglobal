// data/boardData.js
const boardData = [
  {
    id: "todo",
    title: "To Do",
    color: "#E9ECEF",
    tasks: [
      {
        id: "TASK-1",
        title: "Create login UI",
        priority: "High",
        assignee: "user1.png"
      },
      {
        id: "TASK-2",
        title: "Setup project structure",
        priority: "Medium",
        assignee: "user1.png"
      }
    ]
  },
  {
    id: "inprogress",
    title: "In Progress",
    color: "#D6E9FF",
    tasks: [
      {
        id: "TASK-3",
        title: "API integration",
        priority: "High",
        assignee: "user1.png"
      }
    ]
  },
  {
    id: "review",
    title: "Review",
    color: "#FFF3CD",
    tasks: [
      {
        id: "TASK-4",
        title: "UI review",
        priority: "Low",
        assignee: "user2.png"
      }
    ]
  },
  {
    id: "done",
    title: "Done",
    color: "#DFF5DD",
    tasks: [
      {
        id: "TASK-5",
        title: "Initial setup",
        priority: "Low",
        assignee: "user1.png"
      }
    ]
  }
];

export default boardData;