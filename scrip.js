const shoeImage = document.getElementById("shoeImage");

function changeColor(imagePath) {
    shoeImage.src = imagePath;
}

shoeImage.addEventListener("click", function () {

    document.getElementById("modalImage").src = shoeImage.src;

    const modal = new bootstrap.Modal(
        document.getElementById("shoeModal")
    );

    modal.show();

});