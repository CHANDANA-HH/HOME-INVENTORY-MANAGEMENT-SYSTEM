document.addEventListener("DOMContentLoaded", () => {
    let data = JSON.parse(localStorage.getItem("itemsData")) || [];

    // ---------- UPDATE TOP CARDS ----------
    document.getElementById("totalItems").innerText = data.length;

    // Count unique categories
    let categories = [...new Set(data.map(item => item.category))];
    document.getElementById("totalCategories").innerText = categories.length;

    // Total inventory value
    let totalValue = data.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
    document.getElementById("totalInventoryValue").innerText = "₹" + totalValue;

    // ---------- FILL RECENT ITEMS TABLE ----------
    let table = document.getElementById("recentItemsTable");

    table.innerHTML = `
        <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Category</th>
        </tr>
    `;

    data.slice(-5).forEach(item => {
        table.innerHTML += `
            <tr>
                <td>${item.item}</td>
                <td>${item.number}</td>
                <td>${item.price}</td>
                <td>${item.category}</td>
            </tr>
        `;
    });
});
