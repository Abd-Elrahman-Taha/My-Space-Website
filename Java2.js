let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let thumbnails = document.getElementsByClassName("thumb");
  
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  for (i = 0; i < thumbnails.length; i++) {
    thumbnails[i].className = thumbnails[i].className.replace(" active-thumb", "");
  }
  
  slides[slideIndex-1].style.display = "block";  
  thumbnails[slideIndex-1].className += " active-thumb";
}


function showImages(planet) {
  const imageContainer = document.getElementById("imageContainer");
  imageContainer.innerHTML = ""; // Clear existing images
  const imagePaths = {
    sun: ['Images/sun (1).jpg', 'Images/sun (2).jpg', 'Images/sun (3).jpg'],
    mercury: ['Images/mercury1.jpg', 'Images/mercury (2).jpg', 'Images/mercury (3).jpg'],
    venus: ['Images/venus.jpg'],
    earth: ['Images/earth (1).jpg', 'Images/earth (2).jpg', 'Images/earth (3).jpg'],
    mars: ['Images/mars (1).jpg', 'Images/mars (2).jpg', 'Images/mars (3).jpg','Images/mars3.jpg'],
    jupiter: ['Images/jupiter (1).jpg', 'Images/jupiter (2).jpg', 'Images/jupiter3.png','Images/jupiter(3).jpg'],
    saturn: ['Images/saturn (1).jpg', 'Images/saturn (2).jpg', 'Images/saturn (3).jpg'],
    uranus: ['Images/uranus (1).jpg', 'Images/uranus (2).jpg'],
    neptune: ['Images/neputne (1).jpg', 'Images/neputne (2).jpg']
};

  if (planet === 'all') {
      // Show all images from all planets and the sun
      for (const planetKey in imagePaths) {
          addImagesToContainer(imagePaths[planetKey], planetKey);
      }
  } else {
      // Show images only for the selected planet
      addImagesToContainer(imagePaths[planet], planet);
  }
}

function addImagesToContainer(imageArray, planetName) {
  const imageContainer = document.getElementById("imageContainer");
  imageArray.forEach(imageSrc => {
      const imageBox = document.createElement("div");
      imageBox.classList.add("image-box");

      const img = document.createElement("img");
      img.src = imageSrc;

      const overlay = document.createElement("div");
      overlay.classList.add("overlay");
      overlay.innerText = planetName;

      imageBox.appendChild(img);
      imageBox.appendChild(overlay);
      imageContainer.appendChild(imageBox);
  });
}

function myf() {
  var x=document.getElementById("name").value;
  var y=document.getElementById("pass").value;
  var z=document.getElementById("message1");
  var a=document.getElementById("message2");
  if(x=="ahmed" && y==123){
  {document.getElementById("message1").innerHTML= "Hi "+x;}
    z.style.display ="flex";
    a.style.display ="none";
}
  else{
      document.getElementById("message2").innerHTML= "Invalid Username or Password";
      z.style.display = "none";
      a.style.display = "flex";

  }

}
