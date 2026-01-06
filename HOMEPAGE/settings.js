function saveProfile() {
    let user = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    localStorage.setItem("userProfile", JSON.stringify(user));
    alert("Profile Saved!");
}

function savePreferences() {
    let prefs = {
        category: document.getElementById("defaultCategory").value,
        sort: document.getElementById("defaultSort").value
    };

    localStorage.setItem("inventoryPrefs", JSON.stringify(prefs));
    alert("Preferences Saved!");
}

function clearAllData() {
    if (confirm("Are you sure you want to delete all inventory data?")) {
        localStorage.removeItem("itemsData");
        alert("All items deleted!");
    }
}
