

var tasks = [];

    function addTask() {
      var input = document.getElementById("task-input");
      var text = input.value.trim();

      if (!text) {
        alert("Please write something!");
        return;
      }

      tasks.push(text);
      input.value = "";
      showTasks();

      console.log("Current tasks:", tasks);
    }

    function editTask(index) {
      var updated = prompt("Edit task:", tasks[index]);
      if (updated && updated.trim()) {
        tasks[index] = updated.trim();
        showTasks();
      }
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      showTasks();
    }

    function showTasks() {
      var list = document.getElementById("task-list");
      list.innerHTML = "";

      for (var i = 0; i < tasks.length; i++) {
        list.innerHTML +=
          "<li>" + tasks[i] +
          " <button onclick='editTask(" + i + ")'>Edit</button>" +
          " <button onclick='deleteTask(" + i + ")'>Delete</button></li>";
      }
    }