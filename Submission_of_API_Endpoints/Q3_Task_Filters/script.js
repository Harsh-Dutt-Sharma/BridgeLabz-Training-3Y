// Q3 Task filters with jQuery AJAX. Start JSON Server on port 3003.
$(function () {
    function loadTasks(filter) {
        let params = {};
        if (filter === "completed") params.completed = true;
        else if (filter !== "all") params.priority = filter;

        $.get("http://localhost:3003/tasks", params, function (tasks) {
            if (filter === "completed") {
                tasks = tasks.filter(function (task) { return task.completed; });
            }

            $("#tasks").empty();
            if (!tasks.length) {
                $("#tasks").html("<li>No tasks found.</li>");
                return;
            }

            tasks.forEach(function (task) {
                $("#tasks").append(`
                    <li class="task">
                        <label>
                            <input type="checkbox" data-id="${task.id}" ${task.completed ? "checked" : ""}>
                            ${task.title}
                        </label>
                        <span>${task.priority}</span>
                    </li>
                `);
            });
        }).fail(function () {
            $("#message").text("Could not load tasks.");
        });
    }

    $("#filter").on("change", function () { loadTasks(this.value); });
    $("#tasks").on("change", "input", function () {
        const id = $(this).data("id");
        const completed = $(this).is(":checked");
        $.ajax({
            url: "http://localhost:3003/tasks/" + id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: completed })
        }).done(function () { loadTasks($("#filter").val()); })
          .fail(function () { $("#message").text("Task update failed."); loadTasks($("#filter").val()); });
    });
    loadTasks("all");
});
