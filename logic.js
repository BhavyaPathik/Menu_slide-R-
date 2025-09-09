const btn = document.getElementById("home");
// gets the location of the button with the id button can use class for locating someting
const panel = document.getElementById("panel");
// same this gets the location of panel
btn.addEventListener("click", function() { 
    panel.classList.toggle("open");
});
// event listner tells the html that when this event (here click on button) then run this code (opening the menu bar)
// function () or () => means same thing