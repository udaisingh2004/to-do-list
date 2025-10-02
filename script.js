// Get references to the HTML elements we need
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Add a new task when the button is clicked
addTaskBtn.addEventListener('click', addTask);

// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    // Check if the input is not empty
    if (taskText !== "") {
        // Create new list item (li)
        const li = document.createElement('li');
        li.textContent = taskText;

        // Create a 'remove' button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        
        // Add a click event to the remove button
        removeBtn.addEventListener('click', () => {
            taskList.removeChild(li);
        });

        // Append the remove button to the list item
        li.appendChild(removeBtn);

        // Append the new list item to the task list
        taskList.appendChild(li);

        // Clear the input field for the next task
        taskInput.value = '';
    }
}