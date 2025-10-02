
      const taskInput = document.getElementById("taskInput");
      const addBtn = document.getElementById("addBtn");
      const taskList = document.getElementById("taskList");
      const successMessage = document.getElementById("successMessage");

      let tasks = [];
      let editingId = null;

      function generateId() {
        return Date.now().toString();
      }

      function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
          return;
        }

        const task = {
          id: generateId(),
          text: taskText,
          completed: false,
        };

        tasks.push(task);
        taskInput.value = "";
        renderTasks();
      }

      function deleteTask(id) {
        tasks = tasks.filter((task) => task.id !== id);
        renderTasks();
      }

      function toggleComplete(id) {
        const task = tasks.find((t) => t.id === id);
        if (task) {
          task.completed = !task.completed;
          renderTasks();
        }
      }

      function startEdit(id) {
        editingId = id;
        renderTasks();
      }

      function saveEdit(id, newText) {
        const task = tasks.find((t) => t.id === id);
        if (task && newText.trim() !== "") {
          task.text = newText.trim();
        }
        editingId = null;
        renderTasks();
      }

      function renderTasks() {
        if (tasks.length === 0) {
          taskList.innerHTML =
            "<div class=\"empty-state\">Vazifalar yo'q. Yangi vazifa qo'shing!</div>";
          return;
        }

        taskList.innerHTML = tasks
          .map((task) => {
            if (editingId === task.id) {
              return `
                        <div class="task-item">
                            <input type="text" value="${task.text}" id="editInput-${task.id}" autofocus>
                            <button class="save-btn" onclick="saveEdit('${task.id}', document.getElementById('editInput-${task.id}').value)">
                                Saqlash
                            </button>
                        </div>
                    `;
            }

            return `
                    <div class="task-item ${
                      task.completed ? "completed" : ""
                    }" onclick="toggleComplete('${task.id}')">
                        <div class="task-text">${task.text}</div>
                        <div class="task-actions">
                            <button class="edit-btn" onclick="event.stopPropagation(); startEdit('${
                              task.id
                            }')">✏️</button>
                            <button class="delete-btn" onclick="event.stopPropagation(); deleteTask('${
                              task.id
                            }')">🗑️</button>
                        </div>
                    </div>
                `;
          })
          .join("");
      }

      addBtn.addEventListener("click", addTask);
      taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          addTask();
        }
      });

      window.deleteTask = deleteTask;
      window.toggleComplete = toggleComplete;
      window.startEdit = startEdit;
      window.saveEdit = saveEdit;


      renderTasks();
