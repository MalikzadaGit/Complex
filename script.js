// Appointment Form Validation

const form = document.getElementById("appointmentForm");
const message = document.getElementById("message");


form.addEventListener("submit", function(event){

    event.preventDefault();

    message.innerHTML = 
    "✅ Your appointment request has been submitted successfully. We will contact you soon.";

    message.style.display = "block";

    form.reset();

});