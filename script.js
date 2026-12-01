
let currentPhoto = 1;

function changePhoto() {

    let photo = document.getElementById("studentPhoto");

    if (currentPhoto === 1) {

        photo.src = "IMAGE 1.jpeg";
        currentPhoto = 2;

    } else {

        photo.src = "image 2.jpeg";
        currentPhoto = 1;

    }

}
