// Q5 Timetable viewer. Start JSON Server on port 3005.
const daySelect = document.getElementById("day");
const schedule = document.getElementById("schedule");

async function loadTimetable(day) {
    schedule.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch("http://localhost:3005/timetable?day=" + day);
        if (!response.ok) throw new Error("Request failed");
        const classes = await response.json();

        schedule.innerHTML = "";
        if (!classes.length) {
            schedule.innerHTML = "<p>No classes today.</p>";
            return;
        }

        classes.forEach(function (item) {
            const card = document.createElement("article");
            card.className = "class-card";
            card.innerHTML = `
                <h2>${item.subject}</h2>
                <p><strong>Faculty:</strong> ${item.faculty}</p>
                <p><strong>Time:</strong> ${item.time}</p>
            `;
            schedule.appendChild(card);
        });
    } catch (error) {
        schedule.innerHTML = "<p class='error'>Unable to load timetable.</p>";
    }
}

daySelect.addEventListener("change", function () {
    loadTimetable(daySelect.value);
});
loadTimetable(daySelect.value);
