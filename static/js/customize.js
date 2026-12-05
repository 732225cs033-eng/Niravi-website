document.addEventListener("DOMContentLoaded", function () {

    const tshirtMockup = document.getElementById("tshirtMockup");
    const tshirtDesign = document.getElementById("tshirtDesign");

    const customText = document.getElementById("customText");
    const fontSelect = document.getElementById("fontSelect");
    const textColor = document.getElementById("textColor");
    const textSize = document.getElementById("textSize");

    const imageUpload = document.getElementById("imageUpload");

    const frontButton = document.getElementById("frontButton");
    const backButton = document.getElementById("backButton");
    const previewSide = document.getElementById("previewSide");

    const resetButton = document.getElementById("resetButton");


    /* =========================
       T-SHIRT COLOR
    ========================= */

    const colorOptions = document.querySelectorAll(".color-option");

    colorOptions.forEach(function (button) {

        button.addEventListener("click", function () {

            colorOptions.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const color = button.dataset.color;

            tshirtMockup.style.background = color;

        });

    });


    /* =========================
       T-SHIRT STYLE
    ========================= */

    const shirtOptions = document.querySelectorAll(".shirt-option");

    shirtOptions.forEach(function (button) {

        button.addEventListener("click", function () {

            shirtOptions.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

        });

    });


    /* =========================
       SIZE
    ========================= */

    const sizeOptions =
        document.querySelectorAll(".custom-size-options button");

    sizeOptions.forEach(function (button) {

        button.addEventListener("click", function () {

            sizeOptions.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

        });

    });


    /* =========================
       ADD TEXT
    ========================= */

    customText.addEventListener("input", function () {

        tshirtDesign.textContent =
            customText.value || "Your Design";

    });


    /* =========================
       FONT
    ========================= */

    fontSelect.addEventListener("change", function () {

        tshirtDesign.style.fontFamily =
            fontSelect.value;

    });


    /* =========================
       TEXT COLOR
    ========================= */

    textColor.addEventListener("input", function () {

        tshirtDesign.style.color =
            textColor.value;

    });


    /* =========================
       TEXT SIZE
    ========================= */

    textSize.addEventListener("input", function () {

        tshirtDesign.style.fontSize =
            textSize.value + "px";

    });


    /* =========================
       IMAGE UPLOAD
    ========================= */

    imageUpload.addEventListener("change", function () {

        const file = imageUpload.files[0];

        if (!file) {
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            tshirtDesign.innerHTML = "";

            const image = document.createElement("img");

            image.src = event.target.result;

            image.style.maxWidth = "110px";
            image.style.maxHeight = "110px";
            image.style.objectFit = "contain";

            tshirtDesign.appendChild(image);

        };

        reader.readAsDataURL(file);

    });


    /* =========================
       FRONT / BACK
    ========================= */

    frontButton.addEventListener("click", function () {

        frontButton.classList.add("active");
        backButton.classList.remove("active");

        previewSide.textContent = "Front";

        tshirtDesign.style.opacity = "1";

    });


    backButton.addEventListener("click", function () {

        backButton.classList.add("active");
        frontButton.classList.remove("active");

        previewSide.textContent = "Back";

        tshirtDesign.style.opacity = "0.7";

    });


    /* =========================
       RESET
    ========================= */

    resetButton.addEventListener("click", function () {

        tshirtMockup.style.background = "#171717";

        tshirtDesign.innerHTML = "Your Design";

        tshirtDesign.style.fontFamily = "Arial";
        tshirtDesign.style.color = "#ffffff";
        tshirtDesign.style.fontSize = "25px";
        tshirtDesign.style.opacity = "1";

        customText.value = "";

        fontSelect.value = "Arial";

        textColor.value = "#ffffff";

        textSize.value = "25";

        imageUpload.value = "";

        colorOptions.forEach(function (item) {
            item.classList.remove("active");
        });

        document
            .querySelector(".color-option.black")
            .classList.add("active");

        sizeOptions.forEach(function (item) {
            item.classList.remove("active");
        });

        document
            .querySelector(".custom-size-options button:nth-child(3)")
            .classList.add("active");

        frontButton.classList.add("active");
        backButton.classList.remove("active");

        previewSide.textContent = "Front";

    });


    /* =========================
       ADD TO CART
    ========================= */

    document
        .getElementById("addCustomCart")
        .addEventListener("click", function () {

            alert("Your customized T-shirt has been added to cart!");

        });

});