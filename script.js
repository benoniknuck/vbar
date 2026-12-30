const areas = document.querySelectorAll("map area");

const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");
const closePopup = document.getElementById("closePopup");

// OPEN IMAGE WHEN CLICKED

areas.forEach(area => {

    area.addEventListener("click", function(event) {

        event.preventDefault();

        popupImage.src = this.href;

        popup.classList.add("active");

    });

});

// CLOSE IMAGE

closePopup.addEventListener("click", function() {

    popup.classList.remove("active");

});

// CLOSE WHEN CLICKING OUTSIDE IMAGE

popup.addEventListener("click", function(event) {

    if (event.target === popup) {
        popup.classList.remove("active");
    }

});

// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        popup.classList.remove("active");
    }

});