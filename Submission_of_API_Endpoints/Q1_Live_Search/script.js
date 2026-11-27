// Q1 Live Search. Start: json-server --watch db.json --port 3001
$(function () {
    const results = $("#results");
    const loading = $("#loading");

    function searchProducts(value = "") {
        loading.text("Loading...");
        results.empty();

        $.ajax({
            url: "http://localhost:3001/products",
            data: { q: value },
            method: "GET",
            success: function (products) {
                loading.text("");
                if (products.length === 0) {
                    results.html("<p>No products found.</p>");
                    return;
                }

                products.forEach(function (product) {
                    results.append(`
                        <article class="card">
                            <img src="${product.image}" alt="${product.name}">
                            <h2>${product.name}</h2>
                            <p>Price: ₹${product.price}</p>
                        </article>
                    `);
                });
            },
            error: function () {
                loading.text("Could not load products.");
            }
        });
    }

    $("#search").on("input", function () {
        searchProducts($(this).val());
    });
    searchProducts();
});
