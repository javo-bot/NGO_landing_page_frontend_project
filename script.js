// SELECT ALL STEPS

const steps = document.querySelectorAll(".form-step");


// SELECT NEXT BUTTONS

const nextButtons = document.querySelectorAll(".next-btn");


// CURRENT STEP

let currentStep = 0;


// NEXT BUTTON LOGIC

nextButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // HIDE CURRENT STEP
        steps[currentStep].classList.remove("active-step");

        // MOVE TO NEXT STEP
        currentStep++;

        // SHOW NEXT STEP
        steps[currentStep].classList.add("active-step");

    });

});


// DONATION AMOUNT BUTTONS

const amountButtons =
document.querySelectorAll(".donation-amounts button");


amountButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // REMOVE ACTIVE STATE
        amountButtons.forEach((btn) => {
            btn.style.background = "white";
            btn.style.color = "#1b8a5a";
        });

        // ACTIVATE CLICKED BUTTON
        button.style.background = "#1b8a5a";
        button.style.color = "white";

    });

});


// PAYMENT METHOD BUTTONS

const paymentButtons =
document.querySelectorAll(".payment-methods button");


paymentButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // REMOVE ACTIVE STATE
        paymentButtons.forEach((btn) => {
            btn.style.background = "white";
            btn.style.color = "#1b8a5a";
        });

        // ACTIVATE CLICKED BUTTON
        button.style.background = "#1b8a5a";
        button.style.color = "white";

    });

});


// COMPLETE DONATION BUTTON

const completeDonation =
document.querySelector("#step3 .donate-btn");


completeDonation.addEventListener("click", () => {

    alert("Thank you for supporting HopeBridge Initiative!");

});