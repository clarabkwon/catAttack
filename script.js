const button = document.getElementById("sillyButton");
var imgContainer = document.getElementsByClassName("catImgClass")[0];
const img = document.getElementById("tapCat")
const catAttackText = document.getElementById("msg");
var counter = 0;
img.style.display = "none"; // Hide image until button is clicked


// Set the image to a random position on the screen
imgContainer.style.left = Math.floor(Math.random() * window.innerWidth) + "px";
imgContainer.style.top = Math.floor(Math.random() * window.innerHeight) + "px";

// Add an event for when user clicks button, cat image duplicates
button.addEventListener("click", onClick);

function onClick() {
    if (counter <= 42) {

        // Create a duplicate of the image
        var clone = img.cloneNode(true);
        // Make sure the clone doesn't interfere with clicking the button
        clone.style.pointerEvents = "none";
        // Set a random postion for the next image
        clone.style.left = Math.floor(Math.random() * window.innerWidth) + "px";
        clone.style.top = Math.floor(Math.random() * window.innerHeight) + "px";

        document.body.appendChild(clone);
        // Make image visible 
        img.style.display = "block";
        console.log(counter);
        counter++
    }
 
    if (counter === 41) {
        button.addEventListener("click", showButtonMessage);
    } 
    if (counter === 42) {
        
        button.style.pointerEvents = "none"; // Disable button after 41 clicks
        clone.style.pointerEvents = "auto";
        clone.style.cursor = "pointer";
        clone.addEventListener("click", aprilFools);

        catAttackText.style.cursor = "pointer";
        catAttackText.addEventListener("click", showMessage)

        console.log("YAY! You found the hidden message :)");
    }
}

function aprilFools() {
    alert("April Fools! You clicked the button 41 times! (4/1) This isn't the hidden message though :p");
}

function showMessage() {
    alert("Meow, the message is not here")
    
}

function showButtonMessage() {
    alert("That's a lot of cats! You can't click the button anymore, but maybe there's something else you can click?");
}


