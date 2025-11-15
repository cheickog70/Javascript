function upDate(previewPic) {
    // Update background image
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    
    // Update text content with alt text
    document.getElementById("image").innerHTML = previewPic.alt;
    
    console.log("Image updated: " + previewPic.alt);
}

function unDo() {
    // Reset background image
    document.getElementById("image").style.backgroundImage = "url('')";
    
    // Reset text content to original
    document.getElementById("image").innerHTML = "<p>Explore our beautiful gallery of nature and urban landscapes. Hover over or focus on any image below to see it displayed here with a detailed description.</p>";
    
    console.log("Image reset to default");
}

function init() {
    console.log("Page loaded - initializing gallery");
    
    // Get all preview images
    var images = document.getElementsByClassName('preview');
    
    // Loop through each image
    for (var i = 0; i < images.length; i++) {
        // Add tabindex for keyboard navigation
        images[i].setAttribute('tabindex', '0');
        
        // Add focus and blur event listeners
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