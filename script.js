
// Initialize EmailJS
(function () {
    emailjs.init("B_JbMFK3ryOGLc41z");
})();

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
        "service_fg2d61q",
        "template_7ckn7lj",
        this
    ).then(function () {

        document.getElementById("successMsg").innerText =
        "Message sent successfully! I will contact you soon.";

        form.reset();

    }, function (error) {

        document.getElementById("successMsg").innerText =
        "Failed to send message. Please try again.";

    });

});