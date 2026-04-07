// Contact form validation
document.addEventListener('DOMContentLoaded', () => {
 const form = document.getElementById('contactForm');
 if(form) {
 form.addEventListener('submit', e => {
 e.preventDefault();
alert('Thank you! We will contact you soon.');
 form.reset();
});
}
});

// Order button
function orderNow() {
    alert('Redirecting to order page... (placeholder)');
}




// Menu order and feedback validation

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("orderForm");

 if (form) {
 form.addEventListener("submit", function (e) {
 e.preventDefault();

const foods = document.querySelectorAll(
'input[name="food"]:checked'
);

  const feedback = document
 .getElementById("feedback")
.value
 .trim();

if (foods.length === 0) {
 alert("Please select at least one food.");
 return;
}

if (feedback === "") {
alert("Please enter your feedback.");
 return;
}

alert("Thank you! Your order and feedback have been received.");

form.reset();

});

    }

});












/*

var images = [
    "pictures/jollof1.jpeg",
    "pictures/jollof2.jpeg",
    "pictures/pizza1.jpeg",
    "pictures/pizza2.jpeg",
	"pictures/pizza3.jpeg",
	"pictures/friedrice2.jpeg",
	"pictures/friedrice2.jpeg",
	"pictures/burger1.jpeg",
	"pictures/burger2.jpeg",
	"pictures/burger3.jpeg",
	"pictures/waakye1.jpeg",
	"pictures/waakye2.jpeg",
	"pictures/banku.jpeg",
	"pictures/fufu.jpeg",
    
];

var index = 0;

function changeSlide(){

    document.getElementById("slide").src=images[index];

    index++;

    if (index >= images.length){
        index = 0;
    }
}

setInterval(changeSlide,3000);
*/
	
	/*
    document.body.style.backgroundImage = "url('" + bgImages[bgIndex] + "')";

    bgIndex++;

    if (bgIndex >= bgImages.length) {
        bgIndex = 0;
    }
	
}

// Change background every 3 seconds
setInterval(changeBackground, 3000);

// Set first background when page loads
window.onload = changeBackground;

// Contact form validation
function validateForm() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill all fields");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}

"pictures/jollof1.jpeg",
    "pictures/jollof2.jpeg",
    "pictures/pizza1.jpeg",
    "pictures/pizza2.jpeg",
	"pictures/pizza3.jpeg",
	"pictures/friedrice2.jpeg",
	"pictures/friedrice2.jpeg",
	"pictures/burger1.jpeg",
	"pictures/burger2.jpeg",
	"pictures/burger3.jpeg",
	"pictures/waakye1.jpeg",
	"pictures/waakye2.jpeg",
	"pictures/banku.jpeg",
	"pictures/fufu.jpeg",
	*/