
console.log("JS LOADED");

fetch('http://localhost:3000/api/status')
.then(res => res.json())
.then(data => {
    console.log("DATA:", data);

    document.getElementById("users").innerText = data.totalUsers;
    document.getElementById("bandwidth").innerText = data.bandwidth;

    const apsDiv = document.getElementById("aps");
    apsDiv.innerHTML = "";

    data.aps.forEach(ap => {
        const card = document.createElement("div");
        card.className = "card " + ap.status;

        card.innerHTML = `
            <h3>${ap.name}</h3>
            <p>Status: ${ap.status}</p>
            <p>Users: ${ap.users}</p>
        `;

        apsDiv.appendChild(card);
    });
})
.catch(err => console.error("ERROR:", err));