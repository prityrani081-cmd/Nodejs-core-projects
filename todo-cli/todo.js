const { log } = require("console");
const fs = require("fs");
const filepath = "./tasks.json";

//LoadTask
const loadTasks = () => {
  try {
    const dataBuffer = fs.readFileSync(filepath);
    const dataJSON = dataBuffer.toString();
    return JSON.parse(dataJSON);
  } catch (error) {
    return [];
  }
};

//SaveTask
const SaveTask = (task) => {
  const dataJSON = JSON.stringify(task);
  fs.writeFileSync(filepath, dataJSON);
};

//AddTask
const addTask = (task) => {
  const tasks = loadTasks();
  tasks.push({ task }); //{} deyay array r vitor obj akare data save hobe & display hobe

  SaveTask(tasks);
  console.log(`Task added : ${task}`);
};

//ListTask
const ListTask = () => {
  const tasks = loadTasks();
  tasks.forEach((task, index) => {
    console.log(`${index + 1} - ${task.task}`); //1st task holo object er name r 2nd task holo oi obj er e property
  });
};

//RemoveTask
const removeTask = (task) => {
  const tasks = loadTasks();

  if (task < 1 || task > tasks.length || isNaN(task)) {
    console.log("Enter valid length");
    return;
  }
  tasks.splice(task - 1, 1);
  SaveTask(tasks);
  console.log("Task remove successfully");
};

//Add Task by terminal
const command = process.argv[2];
const argument = process.argv[3];

if (command === "add") {
  addTask(argument);
} else if (command === "list") {
  ListTask();
} else if (command === "remove") {
  removeTask(parseInt(argument));
} else {
  console.log("Command not found!");
}
