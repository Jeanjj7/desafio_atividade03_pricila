document.getElementById("btn").onclick = function() {
    let card = document.querySelector(".card");

    if (card.style.backgroundColor == "lightgreen") {
        card.style.backgroundColor = "lightblue";
        card.style.transform = "scale(1)";
        card.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.2)";
    } else {
        card.style.backgroundColor = "lightgreen";
        card.style.transform = "scale(1.05)";
        card.style.boxShadow = "0 12px 25px rgba(0, 128, 0, 0.4)";
    }
}