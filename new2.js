// =============================
// 1) Select Elements
// =============================
const textFeild = document.getElementById("task");
// isse hum text jaha input hoga us feild ko select kr rhe h
const addButton = document.getElementById("add");
// add button ko select kiya jiska use krna h hume
const taskList = document.getElementById("list");
// us feils ko select kiya jaha par hume apne task input krke show krna h
const searchInput = document.getElementById("search");
// ye wo feild jaha se hum apne list me se kuch serch krna chahte h ye wo input h
const filterSelect = document.getElementById("one");
// ye bhi list ke according filter krta h data ko usko select kiya h
const sortSelect = document.getElementById("two");
// ye bhi list ke according filter krta h data ko usko select kiya h

// =============================
// 2) Load From LocalStorage
// =============================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*
1. localStorage से "tasks" नाम का data उठाती है
2. JSON.parse() string → array object में बदलता है
3. अगर कुछ नहीं मिला — || [] खाली array सेट कर देता है

इससे पुरानी सारी task list reload होने पर भी बनी रहती है।
*/

//JSON.parse ye line local storage se task ke input ka data pick krta h (pick krne ke liye hum get ka use krte h jaise getItem kaha se pick krna h wo hum bracket ke ander dalte h ("Tasks"))
let editId = null;
// // ये variable बताता है कि अभी user कौन सा task edit कर रहा है।
// अगर null है → Add mode
// अगर नंबर है → Edit mode
// Save Tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
//यह function हर बार tasks बदलने पर array → JSON string बनाकर localStorage में save कर देता है। isme hum set ke through apna task add kr sakte h local stoarge me

// =============================
// 3) Render Tasks
// =============================
function renderTasks(list = tasks) {
  // ye line UI par task ko dikhane me madad krta h
  taskList.innerHTML = "";
  //ye purane task ko hata deta h UI ko clear kr deta h jisse hum fresh list UI par render kar sake

  list.forEach((task) => {
    //diye gye har task par loop chlata h
    const li = document.createElement("div");
    //ye list item ki jagah banta h or auto li create krta h list ke ander

    li.innerHTML = `
        <div style="
          margin:7px 0;
          padding:10px;
          border-radius:6px;
          background:#fafafa;
          color:black;
          border-left:6px solid ${
            task.status === "done" ? "#0077ff" : "#00c853"
          };
          display:flex;
          justify-content:space-between;
          align-items:center;
        ">
        <div>
            <b style="text-decoration:${
              task.status === "done" ? "line-through" : "none"
            }">
              ${task.text}
            </b><br>
            <small>${task.date} — ${task.time}</small>
          </div>

          <div>
            <button onclick="toggleStatus(${task.id})"
              style="padding:4px 10px; margin-right:8px; background:#00c853; color:white; border:none; border-radius:5px;">
              ✔
            </button>

            <button onclick="editTask(${task.id})"
              style="padding:4px 10px; margin-right:8px; background:#2979ff; color:white; border:none; border-radius:5px;">
              Edit
            </button>

            <button onclick="deleteTask(${task.id})"
              style="padding:4px 10px; background:#ff5252; color:white; border:none; border-radius:5px;">
              Delete
            </button>
          </div>
        </div>
    `;
    // //1st div me style kiya h task ke status ke (task.status === "done" ? "#0077ff" : "#00c853") ye diya hua box ke left side ke border pe. 2nd (<b style="text-decoration:${
    //   task.status === "done" ? "line-through" : "none"
    // }">) ye agr kaam done ho gya h to uske upr line over kregi or ${task.text} ye task ka naam show kregi <small>${task.date} — ${task.time}</small> small me har task ke nice uski or time show hogi
    taskList.appendChild(li); // bnaye hue div ko UI ke list me add krta h
  });
}

// =============================
// 4) Add Task / Save Edit
// =============================
addButton.addEventListener("click", () => {
  const text = textFeild.value.trim();
  if (!text) return alert("Enter something!");

  const now = new Date();

  if (editId !== null) {
    tasks = tasks.map((t) => (t.id === editId ? { ...t, text } : t));
    editId = null;
    addButton.textContent = "Add";
  } else {
    tasks.push({
      id: Date.now(),
      text,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      status: "todo",
    });
  }

  textFeild.value = "";
  saveTasks();
  renderTasks();
});

// =============================
// 5) Edit Task
// =============================
function editTask(id) {
  const t = tasks.find((x) => x.id === id);
  textFeild.value = t.text;
  editId = id;
  addButton.textContent = "Save";
}

// =============================
// 6) Delete Task
// =============================
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

// =============================
// 7) Toggle Status (Done/To-Do)
// =============================
function toggleStatus(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, status: t.status === "todo" ? "done" : "todo" } : t
  );
  saveTasks();
  renderTasks();
}

// =============================
// 8) Search Feature
// =============================
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();

  const filtered = tasks.filter((t) => t.text.toLowerCase().includes(keyword));

  renderTasks(filtered);
});

// =============================
// 9) Filter: All / To-Do / Done
// =============================
filterSelect.addEventListener("change", () => {
  const val = filterSelect.value;

  if (val === "All") return renderTasks();

  const filtered = tasks.filter(
    (t) => t.status.toLowerCase() === val.toLowerCase()
  );
  renderTasks(filtered);
});

// =============================
// 10) Sort: Newest / Oldest
// =============================
sortSelect.addEventListener("change", () => {
  const val = sortSelect.value;
  let sorted = [...tasks];

  if (val === "Newest") sorted.sort((a, b) => b.id - a.id);
  if (val === "Oldest") sorted.sort((a, b) => a.id - b.id);

  renderTasks(sorted);
});

// =============================
// 11) Load on Start
// =============================
renderTasks();
// ===============================
// ⭐ NEW — Standalone Quick Stats
// ===============================

// Select elements (only right side)
const statsTotal = document.querySelector("#work-List li:nth-child(1)");
const statsTodo = document.querySelector("#work-List li:nth-child(2)");
const statsDone = document.querySelector("#work-List li:nth-child(3)");
const storageDiv = document.querySelector(".storage");

// ⬇ यह function अपने आप हर 500ms में stats update करता रहेगा
setInterval(() => {
  try {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];

    const total = saved.length;
    const todo = saved.filter((t) => t.status !== "done").length;
    const done = saved.filter((t) => t.status === "done").length;

    // Fill values in UI
    statsTotal.textContent = `Total :- ${total}`;
    statsTodo.textContent = `To-Do :- ${todo}`;
    statsDone.textContent = `Done :- ${done}`;

    // storage usage
    const used = JSON.stringify(localStorage).length;
    storageDiv.textContent = `Storage :- ${used} bytes`;
  } catch (e) {
    console.warn("Stats update failed:", e);
  }
}, 500);
// ===============================
// ⭐ NEW — RANDOM THEME SWITCHER
// ===============================

const themeBtn = document.getElementById("toggle-Theme");

let themeActive = false; // theme ON/OFF flag
let originalStyles = {}; // store original colors

// random color generator
function randomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

// save original page styles
function saveOriginalStyles() {
  originalStyles = {
    bg: document.body.style.background,
    color: document.body.style.color,
  };
}

// apply random theme
function applyRandomTheme() {
  document.body.style.background = randomColor();
  document.body.style.color = randomColor();

  // सभी बॉक्स, बटन, heading में random रंग
  document.querySelectorAll("*").forEach((el) => {
    el.style.backgroundColor = randomColor();
    el.style.color = randomColor();
  });
}

// reset to original theme
function resetTheme() {
  document.body.style.background = originalStyles.bg;
  document.body.style.color = originalStyles.color;

  // सभी elements के inline random styles हटाओ
  document.querySelectorAll("*").forEach((el) => {
    el.style.backgroundColor = "";
    el.style.color = "";
  });
}

// toggle button click
themeBtn.addEventListener("click", () => {
  if (!themeActive) {
    saveOriginalStyles(); // original save
    applyRandomTheme(); // random color theme apply
    themeBtn.textContent = "Switch"; // button text change
    themeActive = true;
  } else {
    resetTheme(); // back to default
    themeBtn.textContent = "Toggle-Theme";
    themeActive = false;
  }
});
// =============================
// ⭐ NEW — CLEAR COMPLETED TASKS
// =============================
const clearBtn = document.getElementById("clear");

clearBtn.addEventListener("click", () => {
  // 1) अगर कोई completed task ही नहीं है
  const hasCompleted = tasks.some((t) => t.status === "done");
  if (!hasCompleted) {
    alert("No completed tasks found!");
    return;
  }

  // 2) सिर्फ DONE वाले हटाओ
  tasks = tasks.filter((t) => t.status !== "done");

  // 3) Save + Render
  saveTasks();
  renderTasks();

  alert("Completed tasks cleared!");
});
