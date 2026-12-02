
// Get elements
let percentage = document.getElementById("percentage");
let loader = document.querySelector(".loader");
let homepage = document.querySelector(".homepage");
let greeting = document.getElementById("greeting");

// Starting percentage
let count = 0;


// DIFFERENT GREETINGS

const greetings = [
    "Hello",
    "Bonjour",
    "Mhoroi",
    "Ciao",
    "こんにちは",
    "Olá",
    "مرحبا"
];

let greetingIndex = 0;


// GREETING ANIMATION

let greetingInterval = setInterval(function() {

    greeting.classList.add("blur");

    setTimeout(function() {

        greetingIndex++;

        if (greetingIndex >= greetings.length) {
            greetingIndex = 0;
        }

        greeting.textContent = greetings[greetingIndex];

        greeting.classList.remove("blur");

    }, 1200);

}, 3000);


// LOADING ANIMATION

let loading = setInterval(function() {

    count++;

    percentage.textContent = count + "%";

    if (count >= 100) {

        // Stop percentage counter
        clearInterval(loading);

        // Stop greeting changes
        clearInterval(greetingInterval);

        // Keep 100% visible for 2 seconds
        setTimeout(function() {

            // Wait for loader to finish moving
            loader.addEventListener("transitionend", function(event) {

                if (event.propertyName === "transform") {

                    // Reveal homepage
                    homepage.classList.add("show");

                }

            }, { once: true });

            // Move loader upwards
            loader.classList.add("hide");

        }, 2000);

    }

}, 80);
