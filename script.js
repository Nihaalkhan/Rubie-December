
const book = document.getElementById("book");
const cover = document.getElementById("cover");

const pages = [
    document.getElementById("page1"),
    document.getElementById("page2"),
    document.getElementById("page3")
];

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressLabel = document.getElementById("progressLabel");
const progressBar = document.getElementById("progressBar");

const hint = document.getElementById("hint");
const stars = document.getElementById("stars");


// 0 = Closed cover
// 1 = Page one
// 2 = Page two
// 3 = Page three / End

let currentStep = 0;


// UPDATE BOOK APPEARANCE

function updateBook() {

    // Open or close the front cover
    cover.classList.toggle("open", currentStep >= 1);


    // Turn the individual pages
    pages.forEach((page, index) => {

        page.classList.toggle(
            "flipped",
            currentStep > index + 1
        );

    });


    // Previous button
    prevBtn.disabled = currentStep === 0;


    // Update navigation and messages

    if (currentStep === 0) {

        nextBtn.innerHTML =
            'Open book <span aria-hidden="true">→</span>';

        progressLabel.textContent = "THE COVER";

        hint.textContent =
            'Tap "Open book" to begin turning the pages.';

    }

    else if (currentStep === 1) {

        nextBtn.innerHTML =
            'Next page <span aria-hidden="true">→</span>';

        progressLabel.textContent = "PAGE 1 OF 3";

        hint.textContent =
            "One page down. There's more.";

    }

    else if (currentStep === 2) {

        nextBtn.innerHTML =
            'Next page <span aria-hidden="true">→</span>';

        progressLabel.textContent = "PAGE 2 OF 3";

        hint.textContent =
            "Keep going. The final page is waiting.";

    }

    else {

        nextBtn.innerHTML =
            'Read again <span aria-hidden="true">↻</span>';

        progressLabel.textContent = "THE END";

        hint.textContent =
            "That's the whole letter. Hope December treats you kindly, Rubie. ♡";

    }


    // Update progress bar
    progressBar.style.width =
        `${(currentStep / 3) * 100}%`;

}



// NEXT PAGE

function nextPage() {

    if (currentStep < 3) {

        currentStep++;

        updateBook();

    }

    else {

        // Restart the book after reaching the end

        currentStep = 0;

        updateBook();

    }

}



// PREVIOUS PAGE

function previousPage() {

    if (currentStep > 0) {

        currentStep--;

        updateBook();

    }

}



// BUTTON EVENTS

nextBtn.addEventListener("click", nextPage);

prevBtn.addEventListener("click", previousPage);



// KEYBOARD NAVIGATION

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        nextPage();

    }

    if (event.key === "ArrowLeft") {

        previousPage();

    }

});



// BACKGROUND STARS

if (stars) {

    for (let i = 0; i < 42; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.textContent =
            i % 4 === 0 ? "✧" : "·";

        star.style.left =
            `${Math.random() * 100}%`;

        star.style.top =
            `${Math.random() * 100}%`;

        star.style.fontSize =
            `${8 + Math.random() * 12}px`;

        star.style.animationDelay =
            `${Math.random() * 4}s`;

        stars.appendChild(star);

    }

}



// INITIALIZE BOOK

updateBook();
