let myImages = ["img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg",
    "img5.jpg",
    "img6.png",
    "img7.jpg",
    "img8.jpg",
    "img9.jpg",
    "img10.jpg",
    "img11.jpg"];

let currentImageIndex = 0;



function render() {
    let contentRef = document.getElementById("main-content");
    for (let index = 0; index < myImages.length; index++) {
        contentRef.innerHTML += getImageTemplate(index);
    }
}

function getImageTemplate(index) {
    return `<img 
                src="./assets/img/${myImages[index]}"
                onclick="openLightbox(${index})"
            >`;
}

function openLightbox(index) {
    currentImageIndex = index;

    document.getElementById("lightbox").style.display = "flex";

    renderLightbox();


}

function renderLightbox() {
    let lightbox = document.getElementById("lightbox");

    lightbox.innerHTML = `
    <div class="lightbox-container">
        <div class="heading-lightbox">
            <p>${myImages[currentImageIndex]}</p>
            <img class="close-icon" src="./assets/img/close-icon.svg" alt="">
        </div>

        <img src="./assets/img/${myImages[currentImageIndex]}" onclick="event.stopPropagation()">

        <div class="buttons">
            <button onclick="previousImage(event)">
                <img class="img-button" src="./assets/img/left-arrow.svg" alt="">
            </button>

            <button onclick="nextImage(event)">
                <img class="img-button" src="./assets/img/right-arrow.svg" alt="">
            </button>
        <div>
    <div>
        
      
       
    `;

    lightbox.onclick = closeLightbox;
}

function previousImage(event) {
    event.stopPropagation();

    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = myImages.length - 1;
    }

    renderLightbox();
}

function nextImage(event) {
    event.stopPropagation();

    currentImageIndex++;

    if (currentImageIndex >= myImages.length) {
        currentImageIndex = 0;
    }

    renderLightbox();
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}