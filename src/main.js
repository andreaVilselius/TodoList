import "./style.css";
import { Todo } from "./Todo";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

//Andrea Vilselius

//create objects
const cleanRoom = new Todo("cleaning", false);
const finnishHomeWork = new Todo("make home work", false);
const makeDinner = new Todo("make dinner", false);
const handleTrash = new Todo("handle trash", false);

const todoList = []; //create empty list to store object
const completedTasks = [];

const completedDiv = document.getElementById("completedTasks");
const taskDiv = document.getElementById("unCompletedTasks");
const ul = document.createElement("ul");
const ul1 = document.createElement("ul");

//populate list with objects
const populateList = () => {
  todoList.push(cleanRoom, finnishHomeWork, makeDinner, handleTrash);
};

//create forms
const formDiv = document.getElementById("form");
const label = document.createElement("label");
label.innerHTML = "Add a Todo:";
label.classList.add("font-color");

label.classList.add("display-2", "delius-swash-caps-regular");

const textInput = document.createElement("input");
textInput.type = "text";

textInput.style.width = "50%";
textInput.style.outline = "none";
textInput.style.border = "none";
textInput.style.borderBottom = "2px rgb(128, 128, 128) solid";

//create buttons
const buttonDiv = document.createElement("div");
buttonDiv.classList.add("d-flex", "gap-4");

const addBtn = document.createElement("button");

//add functionality & style to buttons
addBtn.innerHTML = "Add todo";
addBtn.classList.add("rounded", "todo-btn-color");
addBtn.style.maxWidth = "300px";
addBtn.style.border = "none";
addBtn.classList.add("box-shadow");

const sortBtn = document.createElement("button");
sortBtn.innerHTML = "Sort lists";
sortBtn.classList.add("rounded", "p-3");
sortBtn.style.maxWidth = "300px";
sortBtn.classList.add("box-shadow");
sortBtn.style.border = "none";

//append buttons to divs
buttonDiv.append(addBtn, sortBtn);
formDiv.append(label, textInput, buttonDiv);

//functions

const addTask = () => {
  let taskInput = textInput.value;
  if (taskInput.length <= 0) {
    return;
  }
  const newTask = new Todo(taskInput, false);
  todoList.push(newTask);
  displayUncompletedTasks(newTask);
  textInput.value = "";
};

//create html for uncompleted tasks
const displayUncompletedTasks = (task) => {
  ul.innerHTML = "";
  ul.style.listStyleType = "none";
  ul.classList.add(
    "d-flex",
    "flex-column",
    "align-items-start",
    "gap-3",
    "p-2"
  );
  todoList.forEach((todo, i) => {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.classList.add("checkbox");

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "delete";
    deleteBtn.classList.add("rounded");

    deleteBtn.classList.add("box-shadow");
    deleteBtn.style.border = "none";

    checkbox.checked = todo.isCompleted;
    const span = document.createElement("span");
    const li = document.createElement("li");
    span.innerHTML = todo.task;
    span.style.width = "200px";
    li.classList.add("d-flex", "flex-row", "gap-3");

    handleDeletedTasks(deleteBtn, todoList, i, displayUncompletedTasks);
    handleTasksToggle(checkbox, todo, i);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    ul.appendChild(li);

    taskDiv.appendChild(ul);
  });

  taskDiv.appendChild(ul);
};

//create html for completed tasks
const displayCompletedTasks = () => {
  ul1.innerHTML = "";
  ul1.style.listStyleType = "none";
  ul1.classList.add(
    "d-flex",
    "flex-column",
    "align-items-start",
    "gap-3",
    "p-2"
  );
  completedTasks.forEach((todo, i) => {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.classList.add("checkbox");

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "delete";
    deleteBtn.classList.add("rounded");

    deleteBtn.classList.add("box-shadow");
    deleteBtn.style.border = "none";

    checkbox.checked = todo.isCompleted;
    const span = document.createElement("span");
    const li = document.createElement("li");
    span.innerHTML = todo.task;
    span.style.width = "200px";
    li.classList.add("d-flex", "flex-row", "gap-3");
    handleDeletedTasks(deleteBtn, completedTasks, i, displayCompletedTasks);
    handleTasksToggle(checkbox, todo, i);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    ul1.appendChild(li);
  });

  completedDiv.appendChild(ul1);
};

//handle and remove tasks
const handleDeletedTasks = (deleteBtn, list, i, refreshList) => {
  deleteBtn.addEventListener("click", () => {
    deleteElement(list, i);
    refreshList();
  });
};

//handle and remove completed and uncompleted tasks in respective list
const handleTasksToggle = (checkbox, todo, i) => {
  checkbox.addEventListener("click", () => {
    if (checkbox.checked) {
      todo.isCompleted = true;
      completedTasks.push(todo);
      todoList.splice(i, 1);
      ul.innerHTML = "";
    } else {
      todo.isCompleted = false;
      todoList.push(todo);
      completedTasks.splice(i, 1);
    }
    renderAll();
  });
};

//display HTML
const renderAll = () => {
  displayUncompletedTasks();
  displayCompletedTasks();
};

//sort lists by capital
const sortLists = () => {
  todoList.sort((a, b) => a.task.localeCompare(b.task));
  completedTasks.sort((a, b) => a.task.localeCompare(b.task));
  renderAll();
};
//remove element from list
const deleteElement = (list, i) => {
  list.splice(i, 1);
};

populateList();
displayUncompletedTasks();
addBtn.addEventListener("click", addTask);
sortBtn.addEventListener("click", sortLists);
