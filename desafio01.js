function mudarCor(botao) {
    let card = botao.parentElement;

    if (card.style.backgroundColor === "lightgreen") {
        card.style.backgroundColor = "lightblue";
        card.style.transform = "scale(1)";
        card.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.15)";
    } else {
        card.style.backgroundColor = "lightgreen";
        card.style.transform = "scale(1.05)";
        card.style.boxShadow = "0 10px 20px rgba(0, 128, 0, 0.3)";
    }
}