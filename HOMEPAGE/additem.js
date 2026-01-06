let data = JSON.parse(localStorage.getItem("itemsData")) || [];
let editIndex = -1;

function addData() {
    let item = document.getElementById('enterItemInput').value;
    let number = document.getElementById('numberInput').value;
    let price = document.getElementById('enterPriceInput').value;
    let category = document.getElementById('filterCategory1Select').value;

    if (item === "" || number === "" || price === "" || category === "") {
        alert("Please fill the data");
        return;
    }

    if (editIndex === -1) {
        data.push({ item, number, price, category });
    } else {
        data[editIndex] = { item, number, price, category };
        editIndex = -1;
    }

     localStorage.setItem("itemsData", JSON.stringify(data));

    document.getElementById('enterItemInput').value = "";
    document.getElementById('numberInput').value = "";
    document.getElementById('enterPriceInput').value = "";
    document.getElementById('filterCategory1Select').value = "";

    renderData();
}

function renderData() {
    data = JSON.parse(localStorage.getItem("itemsData")) || [];
    let table = document.getElementById('tableData');
    table.innerHTML = `
        <tr>
            <th>Item</th>
            <th>Number of Item</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
        </tr>
    `;

    data.forEach((item, i) => {
        table.innerHTML += `
            <tr>
                <td>${item.item}</td>
                <td>${item.number}</td>
                <td>${item.price}</td>
                <td>${item.category}</td>
                <td>
                    <button onclick="editData(${i})">Edit</button>
                    <button onclick="deleteData(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editData(index) {
    document.getElementById('enterItemInput').value = data[index].item;
    document.getElementById('numberInput').value = data[index].number;
    document.getElementById('enterPriceInput').value = data[index].price;
    document.getElementById('filterCategory1Select').value = data[index].category;
    editIndex = index;
}

function deleteData(index) {
    data.splice(index, 1);
    localStorage.setItem("itemsData", JSON.stringify(data));
    renderData();
}
