function upDate(previewPic) {
    // 1) Changer l'image de fond de la div avec l'ID "image"
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    
    // 2) Changer le texte de la div avec l'ID "image" en utilisant le texte alt de l'image survolée
    document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
    // 1) Réinitialiser l'image de fond de la div avec l'ID "image" à l'état original
    document.getElementById("image").style.backgroundImage = "url('')";
    
    // 2) Réinitialiser le texte de la div avec l'ID "image" au texte d'origine
    document.getElementById("image").innerHTML = "Hover over an image below to display here."; // texte d'origine
}
