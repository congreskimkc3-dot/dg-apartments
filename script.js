document.getElementById("complaintForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        block: document.getElementById("block").value,
        door: document.getElementById("door").value,
        complaint: document.getElementById("complaintText").value
    };

    const res = await fetch("http://localhost:3000/complaints", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await res.text();
    alert(result);
});