function showAlert() {
    alert("Achievers College offers courses in Science, Arts, and Commerce");
}
document.addEventListener("DOMContentLoaded", function () {
    document.body.style.opacity = 0;
    setTimeout(() => {
        document.body.style.transition = "opacity 1s";
        document.body.style.opacity = 1;
    }, 200);
});
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();  // Prevents page reload

    // Show success message
    document.getElementById("successMessage").style.display = "block";

    // Optionally, clear form fields
    this.reset();
});
