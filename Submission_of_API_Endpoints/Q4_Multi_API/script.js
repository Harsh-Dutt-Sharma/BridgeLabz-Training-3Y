// Q4 Fetch + Promise.all. Start JSON Server on port 3004.
async function loadDashboard() {
    const warning = document.getElementById("warning");

    try {
        const responses = await Promise.all([
            fetch("http://localhost:3004/users"),
            fetch("http://localhost:3004/orders"),
            fetch("http://localhost:3004/products")
        ]);

        const data = await Promise.all(responses.map(function (response) {
            if (!response.ok) throw new Error("API failed");
            return response.json();
        }));

        document.getElementById("users").textContent = data[0].length;
        document.getElementById("orders").textContent = data[1].length;
        document.getElementById("products").textContent = data[2].length;
    } catch (error) {
        warning.textContent = "Some data could not be loaded.";
        ["users", "orders", "products"].forEach(function (id) {
            document.getElementById(id).textContent = "Unavailable";
        });
    }
}
loadDashboard();
