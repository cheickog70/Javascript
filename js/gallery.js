function upDate(previewPic) {
    // 1) Changer l'image de fond de la div avec l'ID "image"
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    
    // 2) Changer le texte de la div avec l'ID "image" en utilisant le texte alt de l'image survolée
    document.getElementById("image").innerHTML = previewPic.alt;
    
    console.log("Image updated: " + previewPic.alt);
}

function unDo() {
    // 1) Réinitialiser l'image de fond de la div avec l'ID "image" à l'état original
    document.getElementById("image").style.backgroundImage = "url('')";
    
    // 2) Réinitialiser le texte de la div avec l'ID "image" au texte d'origine
    document.getElementById("image").innerHTML = "Hover over an image below to display here.";
    
    console.log("Image reset to default");
}

function init() {
    console.log("Page loaded - initializing gallery");
    
    // Récupérer toutes les images avec la classe 'preview'
    var images = document.getElementsByClassName('preview');
    
    // Boucle for pour parcourir chaque image
    for (var i = 0; i < images.length; i++) {
        // Ajouter l'attribut tabindex pour permettre la navigation au clavier
        images[i].setAttribute('tabindex', '0');
        
        // Ajouter les écouteurs d'événements onfocus et onblur
        images[i].addEventListener('focus', function() {
            upDate(this);
        });
        
        images[i].addEventListener('blur', function() {
            unDo();
        });
        
        console.log("Added tabindex and event listeners to image: " + images[i].alt);
    }
    
    console.log("Gallery initialization complete");
}