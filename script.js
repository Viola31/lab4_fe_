
let el7 = document.getElementById("el7");
let el8 = document.querySelector("#el8");

let toggle7 = false;
let toggle8 = false;

el7.addEventListener("click", function() {
    toggle7 = !toggle7;
    if (toggle7) {
        el7.style.backgroundColor = "#ffcc00";
        el7.style.color = "#000";
    } else {
        el7.style.backgroundColor = "";
        el7.style.color = "";
    }
});

el8.addEventListener("click", function() {
    toggle8 = !toggle8;
    if (toggle8) {
        el8.style.backgroundColor = "#00cc66";
        el8.style.color = "#fff";
    } else {
        el8.style.backgroundColor = "";
        el8.style.color = "";
    }
});


let imgContainer = document.querySelector("p a");
function addImage() {
    if (!document.getElementById("extra-img")) {
        let newImg = document.createElement("img");
        newImg.src = "./img/playa.jpg";
        newImg.id = "extra-img";
        newImg.width = 500;
        newImg.alt = "Сантандер копія";
        newImg.style.display = "block";
        newImg.style.marginTop = "10px";
        imgContainer.appendChild(newImg);
    }
}
function increaseImage() {
    let extra = document.getElementById("extra-img");
    if (extra) {
        extra.width *= 1.2;
    }
}
function decreaseImage() {
    let extra = document.getElementById("extra-img");
    if (extra) {
        extra.width *= 0.8;
    }
}
function removeImage() {
    let extra = document.getElementById("extra-img");
    if (extra) {
        extra.remove();
    }
}

