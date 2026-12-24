
const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange",
    "pink",
    "cyan",
    "black",
    "brown"
];

function changeColor() {

    const randomIndex = Math.floor(
        Math.random() * colors.length
    );

    const selectedColor = colors[randomIndex];

    document.body.style.backgroundColor = selectedColor;

    document.getElementById("colorName").textContent =
        "Current Color: " + selectedColor;
}
