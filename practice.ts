type Task = {
  id: number;
  title: string;
  completed: boolean;
  dueTo?: string;
};

const a: Task = {
  id: 1,
  title: "Learn TypeScript",
  completed: false,
};

const b: Task = {
  id: 2,
  title: "Learn React",
  completed: true,
  dueTo: "2024-06-30",
};

const c: Task = {
  id: 3,
  title: "Learn Node.js",
  completed: false,
};

const arr: Task[] = [a, b, c];

const completedTasks = arr.filter((task) => !task.completed);

function addTask(title: string): Task {
  const newTask: Task = {
    id: arr.length + 1,
    title: title,
    completed: false,
  };

  return newTask;
}

function toggleComplete(task: Task): Task {
  return { ...task, completed: !task.completed };
}

console.log(completedTasks);
console.log(addTask("Learn Docker"));
console.log(toggleComplete(a));
