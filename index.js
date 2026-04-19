const friends = [
    { name: "Nano", month: 4, day: 25 },
    { name: "Ana", month: 5, day: 7 },
    { name: "Elene", month: 2, day: 3}
];

function updateCountdown() {
    const container = document.getElementById("birthday-container");
    const now = new Date();
    let finalHTML = "";

    friends.forEach(friend => {
        let bday = new Date(now.getFullYear(), friend.month - 1, friend.day);
        if (bday < now) bday.setFullYear(now.getFullYear() + 1);

        const diff = bday - now;
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        finalHTML += `
            <div class="card">
                <div class="name-tag">
                    <h2>${friend.name}</h2>
                </div>
                <div class="timer-grid">
                    <div class="time-box"><span>${d}</span><p>Days</p></div>
                    <div class="time-box"><span>${h}</span><p>Hrs</p></div>
                    <div class="time-box"><span>${m}</span><p>Min</p></div>
                    <div class="time-box"><span>${s}</span><p>Sec</p></div>
                </div>
            </div>
        `;
    });

    container.innerHTML = finalHTML;
}

// Run immediately and then every second
updateCountdown();
setInterval(updateCountdown, 1000);
console.log("Countdown script is running!");