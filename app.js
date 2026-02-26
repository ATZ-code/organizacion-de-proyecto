let tasks = [];
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const data = localStorage.getItem("tasks");
    if (data) {
        tasks = JSON.parse(data);
    }
}
const list = document.getElementById("task-list");

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task.title;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const apiButton = document.getElementById("load-api");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const value = input.value.trim();
    if (!value) return;

    tasks.push({ title: value, completed: false });
    input.value = "";

    saveTasks();
    renderTasks();
});
apiButton.addEventListener("click", async () => {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        const data = await response.json();

        data.forEach((t) => {
            tasks.push({
                title: t.title,
                completed: t.completed,
            });
        });

        saveTasks();
        renderTasks();
    } catch (error) {
        alert("Error cargando tareas");
    }
});
loadTasks();
renderTasks();