window.onload = () => {
    const table = document.getElementById("itemsTable");

    let items = JSON.parse(localStorage.getItem("itemsData")) || [];

    items.forEach(item => {
        table.innerHTML += `
            <tr>
                <td>${item.item}</td>
                <td>${item.number}</td>
                <td>${item.price}</td>
                <td>${item.category}</td>
            </tr>
        `;
    });
};
