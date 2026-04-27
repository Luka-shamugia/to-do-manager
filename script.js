const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const remainingCount = document.getElementById("remainingCount");


// ===== 2. მონაცემების წამოღება =====
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ===== 3. localstorage-ში შენახვა
const save = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};


// ===== 4. დავალების დამატება =====
const addTask = () => {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(), //უნიკალური აიდი (დროის მიხედვით)
    text,
    completed: false
  });

  taskInput.value = ""; // input-ის გასუფთავება
  update(); // განახლება
};


// ===== 5. დავალების წაშლა =====
const deleteTask = (id) => {
  tasks = tasks.filter(t => t.id !== id);
  update();
};


// ===== 6. დავალების სტატუსის შეცვლა =====
const toggleTask = (id) => {
  const task = tasks.find(t => t.id === id); // ვპოულობთ შესაბამის დავალებას
  if (task) task.completed = !task.completed;
  update();
};


// ===== 7.  ეკრანზე გამოტანა =====
const render = () => {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    
    const span = document.createElement("span");
    span.textContent = task.text;

   
    const actions = document.createElement("div");

   
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "წაშლა";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    
    actions.append(checkbox, deleteBtn);

    li.append(span,actions);

    taskList.appendChild(li);
  });
};


// ===== 8. სტატისტიკის განახლება =====
const updateStats = () => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  totalCount.textContent = total;
  completedCount.textContent = completed;
  remainingCount.textContent = total - completed;
};


// ===== 9. // ერთი ფუნქცია, რომელიც ყველაფერს აკეთებს ერთად =====
const update = () => {
  save();
  render();
  updateStats();
};


// ===== 10. ველა დავალების წაშლა =====
const clearAll = () => {
  tasks = [];
  update();
};


// ===== 11. ღილაკებთან დაკავშირება =====
addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearAll);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});


// ===== 12. საწყისი გაშვება =====
// გვერდის გახსნისას უკვე გამოჩნდეს შენახული დავალებები
update();