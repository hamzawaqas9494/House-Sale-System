// top background
function cycleBackgrounds() {
var index = 0;
$imageEls = $('.Slider .Slider-slide'); // Get the images to be cycled.
setInterval(function () {
// Get the next index.  If at end, restart to the beginning.
index = index + 1 < $imageEls.length ? index + 1 : 0;
// Show the next
$imageEls.eq(index).addClass('show');
// Hide the previous
$imageEls.eq(index - 1).removeClass('show');
}, 8000);
};
// Document Ready.
$(function () {
cycleBackgrounds();
});

// nav
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li");
hamburger.addEventListener('click', ()=>{
//Animate Links
navLinks.classList.toggle("open");
links.forEach(link => {
link.classList.toggle("fade");
});
//Hamburger Animation
hamburger.classList.toggle("toggle");
});

// tabbing
function openCity(evt, cityName) {
var i, tabcontent, tablinks;
tabcontent = document.getElementsByClassName("tabcontent");
for (i = 0; i < tabcontent.length; i++) {
tabcontent[i].style.display = "none";
}
tablinks = document.getElementsByClassName("tablinks");
for (i = 0; i < tablinks.length; i++) {
tablinks[i].className = tablinks[i].className.replace(" active", "");
}
document.getElementById(cityName).style.display = "block";
evt.currentTarget.className += " active";
}
// Get the element with id="defaultOpen" and click on it
document.getElementById("defaultOpen").click();

// Accordion
const accordionTriggers = document.querySelectorAll('.accordion__item--trigger');

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener('click', expandAccordion);
});

function expandAccordion(event) {
    const { target: targetElement } = event;
    const isPanelExpanded = targetElement.getAttribute('aria-expanded');
    
    collapseAllAccordions();
    
    if (isPanelExpanded === "false") {
        targetElement.setAttribute('aria-expanded', true);
    } else {
        targetElement.setAttribute('aria-expanded', false);
    }
}

function collapseAllAccordions() {
    accordionTriggers.forEach((trigger) => {
        trigger.setAttribute('aria-expanded', false);
    });
}

//  Calender disable previous date JS
$(function () {
  var dtToday = new Date();
  var month = dtToday.getMonth() + 1;
  var day = dtToday.getDate();
  var year = dtToday.getFullYear();
  if (month < 10)
    month = '0' + month.toString();
  if (day < 10)
    day = '0' + day.toString();
  var maxDate = year + '-' + month + '-' + day;
  $('#date').attr('min', maxDate);
});

// -----Country Code Selection
$("#mobile_code").intlTelInput({
   initialCountry: "in",
   separateDialCode: true,
   // utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/11.0.4/js/utils.js"
});

// Defining a function to validate form 
function printError(elemId, hintMsg) {
document.getElementById(elemId).innerHTML = hintMsg;
}
function validateForm() {
// Retrieving the values of form elements 
var name = document.contactForm.name.value;
var email = document.contactForm.email.value;
var mobile = document.contactForm.mobile.value;
var nameErr = emailErr = mobileErr = nameErr = true;
// Validate name
if(name == "") {
printError("nameErr", "Please enter your name");
} else {
var regex = /^[a-zA-Z\s]+$/;                
if(regex.test(name) === false) {
printError("nameErr", "Please enter a valid name");
} else {
printError("nameErr", "");
nameErr = false;
}
}
// Validate email address
if(email == "") {
printError("emailErr", "Please enter your email address");
} else {
// Regular expression for basic email validation
var regex = /^\S+@\S+\.\S+$/;
if(regex.test(email) === false) {
printError("emailErr", "Please enter a valid email address");
} else{
printError("emailErr", "");
emailErr = false;
}
}
// Validate mobile number
if(mobile == "") {
printError("mobileErr", "enter your number");
} else {
var regex = /^[1-9]\d{9}$/;
if(regex.test(mobile) === false) {
printError("mobileErr", "enter valid number");
} else{
printError("mobileErr", "");
mobileErr = false;
}
}
// Prevent the form from being submitted if there are any errors

};
// slider1 start
$(document).ready(function(){
$("#testimonial-slider").owlCarousel({
items:3,
itemsDesktop:[1000,3],
itemsDesktopSmall:[980,3],
itemsTablet:[768,3],
itemsMobile:[575,1],
pagination:true,
navigation:true,
navigationText:["&#x2190;","&#x2192;"],
autoPlay:true,
});
});
// slider1 end
// slider2 start
$(document).ready(function(){
$("#testimonial-slider-1").owlCarousel({
items:5,
itemsDesktop:[1000,5],
itemsDesktopSmall:[980,4],
itemsTablet:[768,3],
itemsMobile:[575,1],
pagination:true,
navigation:true,
navigationText:["&#x2190;","&#x2192;"],
autoPlay:true,
});
});
// slider2 end

// time picker
$("#timepicker1").timepicki();
// cuntry code
function onChangeCallback(ctr){
console.log("The country was changed: " + ctr);
// $("#selectionSpan").text(ctr);
}
$(document).ready(function () {
$(".niceCountryInputSelector").each(function(i,e){
new NiceCountryInput(e).init();
});
});










