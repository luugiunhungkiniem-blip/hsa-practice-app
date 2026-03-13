let score = localStorage.getItem("lastScore") || 0;

document.getElementById("stats").innerText =
"Last exam score: "+score;