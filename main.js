"use strict";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const priorityInput = document.querySelector("#priority");
const todoList = document.querySelector("#todoList");
const doneList = document.querySelector("#doneList");
const deleteAllButton = document.querySelector("#deleteAll");
const dayElement = document.querySelector("#day");
const dateElement = document.querySelector("#date");
const statusElement = document.querySelector("#appStatus");

const STORAGE_KEY = "todo-list.tasks.v1";
const MAX_TITLE_LENGTH = 500;

const PRIORITIES = ["Low", "Medium", "High"];

const priorityClasses = {
  Low: "priority-low",
  Medium: "priority-medium",
  High: "priority-high",
};

const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

let storageAvailable = true;
let idSequence = 0;

function showStatus(message) {
  statusElement.textContent = message;
  statusElement.hidden = !message;
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTaskDate(value) {
  const date = new Date(value);

  return `${days[date.getDay()]} ${formatDate(date)}`;
}

function updateHeaderDate() {
  const now = new Date();

  dayElement.textContent = days[now.getDay()];
  dateElement.textContent = formatDate(now);
}

function isValidPriority(priority) {
  return PRIORITIES.includes(priority);
}

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === "object" &&
    typeof task.id === "string" &&
    task.id.length > 0 &&
    task.id.length <= 128 &&
    typeof task.title === "string" &&
    task.title.trim().length > 0 &&
    task.title.length <= MAX_TITLE_LENGTH &&
    isValidPriority(task.priority) &&
    typeof task.completed === "boolean" &&
    typeof task.createdAt === "string" &&
    Number.isFinite(Date.parse(task.createdAt))
  );
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw === null) {
      return [];
    }

    const saved = JSON.parse(raw);

    if (!Array.isArray(saved)) {
      throw new Error("Invalid stored data");
    }

    const ids = new Set();

    for (const task of saved) {
      if (!isValidTask(task) || ids.has(task.id)) {
        throw new Error("Invalid stored task");
      }

      ids.add(task.id);
    }

    return saved.map((task) => ({
      id: task.id,
      title: task.title,
      priority: task.priority,
      completed: task.completed,
      createdAt: task.createdAt,
    }));
  } catch {
    storageAvailable = false;

    showStatus(
      "Data tersimpan tidak dapat dibaca. " +
        "Perubahan hanya berlaku selama halaman ini terbuka.",
    );

    return [];
  }
}

let tasks = loadTasks();

function saveTasks() {
  if (!storageAvailable) {
    showStatus(
      "Penyimpanan tidak tersedia. " + "Perubahan hanya tersimpan sementara.",
    );

    return false;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    showStatus("");

    return true;
  } catch {
    showStatus(
      "Task gagal disimpan ke browser. " +
        "Perubahan mungkin hilang setelah refresh.",
    );

    return false;
  }
}

function createTaskId() {
  let id;

  do {
    if (typeof globalThis.crypto?.randomUUID === "function") {
      id = globalThis.crypto.randomUUID();
    } else {
      idSequence += 1;

      id = `${Date.now()}-${idSequence}`;
    }
  } while (tasks.some((task) => task.id === id));

  return id;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = taskInput.value.trim();
  const priority = priorityInput.value;

  if (!title) {
    return;
  }

  if (title.length > MAX_TITLE_LENGTH) {
    showStatus(`Task maksimal ${MAX_TITLE_LENGTH} karakter.`);

    return;
  }

  if (!isValidPriority(priority)) {
    showStatus("Level prioritas tidak valid.");

    return;
  }

  tasks.push({
    id: createTaskId(),
    title,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  });

  updateHeaderDate();
  saveTasks();
  renderTasks();

  taskInput.value = "";
  priorityInput.value = "Low";

  taskInput.focus();
});

function renderTasks() {
  const todoFragment = document.createDocumentFragment();
  const doneFragment = document.createDocumentFragment();

  tasks.forEach(function (task) {
    const taskElement = createElement("div", "task");

    taskElement.dataset.taskId = task.id;

    const checkbox = createElement("input", "task-checkbox");

    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.setAttribute("aria-label", `Tandai selesai: ${task.title}`);

    const taskInfo = createElement("div", "task-info");

    const titleElement = createElement("div", "task-title", task.title);

    const priorityElement = createElement(
      "div",
      `task-priority ${priorityClasses[task.priority]}`,
      `Priority: ${task.priority}`,
    );

    const timeElement = createElement(
      "time",
      "task-time",
      formatTaskDate(task.createdAt),
    );

    timeElement.dateTime = task.createdAt;

    const deleteButton = createElement("button", "task-delete", "Delete");

    deleteButton.type = "button";

    deleteButton.setAttribute("aria-label", `Delete task: ${task.title}`);

    taskInfo.append(titleElement, priorityElement);

    taskElement.append(checkbox, taskInfo, timeElement, deleteButton);

    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;

      saveTasks();
      renderTasks();

      const currentTask = Array.from(
        document.querySelectorAll("[data-task-id]"),
      ).find((element) => element.dataset.taskId === task.id);

      currentTask?.querySelector(".task-checkbox")?.focus({
        preventScroll: true,
      });
    });

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter((item) => item.id !== task.id);

      saveTasks();
      renderTasks();

      taskInput.focus({
        preventScroll: true,
      });
    });

    if (task.completed) {
      doneFragment.appendChild(taskElement);
    } else {
      todoFragment.appendChild(taskElement);
    }
  });

  todoList.replaceChildren(todoFragment);
  doneList.replaceChildren(doneFragment);
}

deleteAllButton.addEventListener("click", function () {
  if (tasks.length === 0) {
    return;
  }

  const confirmed = window.confirm(
    "Hapus semua task, termasuk task yang sudah selesai?",
  );

  if (!confirmed) {
    return;
  }

  tasks = [];

  saveTasks();
  renderTasks();

  taskInput.focus();
});

updateHeaderDate();
renderTasks();
