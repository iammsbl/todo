const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

//Add
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {

    alert("Please enter a task!");
    
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button onclick="deleteTask(this)">Delete</button>
  `;
  taskList.appendChild(li);
  taskInput.value = "";
}

//mark task
function toggleComplete(task) {
  task.parentElement.classList.toggle("completed");



}

//delete
function deleteTask(button) {
  button.parentElement.remove();
}