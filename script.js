// JAVASCRIPT BABY!!

const questionnaire = document.getElementById("questionnaire");
const previousQuestion = document.getElementById("previous-question");
const nextQuestion = document.getElementById("next-question");

const questions = document.querySelectorAll(".question");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const form = document.querySelector("#questionnaire form");
const submitButton = form.querySelector('button[type="submit"]');
const submissionSuccess = document.getElementById("submission-success");

let isSubmitting = false;

let currentQuestion = 0;

// console.log(questions.length);

// questions.forEach((question) => {
//     console.log(question);
// })

const startEngagement = document.getElementById("start-engagement");
const engagement = document.getElementById("engagement");
const footer = document.getElementById("footer");

const pricingItems = document.querySelectorAll(".pricing-item");
const pricingContinue = document.getElementById("pricing-continue");
const pricingPanel = document.getElementById("pricing-panel");
const selectedPackageInput = document.getElementById("selected-package");
const pricingLink = document.querySelector(
    '#engagement-navbar a[href="#pricing"]'
);
const projectsPanel = document.getElementById("projects-panel");
const projectsLink = document.querySelectorAll("#engagement-navbar a")[1];
const projectsContainer = document.querySelector(".projects-container");
const projectVideos = document.querySelectorAll(".project-item video");

const videoObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.play();
            } else {
                entry.target.pause();
            }
        });
    },
    {
        root: projectsContainer,
        threshold: 0.6
    }
);

projectVideos.forEach((video) => {
    videoObserver.observe(video);
});
let selectedPackage = "";

pricingItems.forEach((item) => {
    item.addEventListener("click", () => {
        pricingItems.forEach((packageItem) => {
            packageItem.classList.remove("selected");
        });

        item.classList.add("selected");
        selectedPackage = item.dataset.package;

        pricingContinue.hidden = false;
    });
});

if (sessionStorage.getItem("portfolioEnquirySubmitted") === "true") {
    submissionSuccess.hidden = false;
    startEngagement.disabled = true;
}

const backToTop = document.getElementById("back-to-top");

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

pricingLink.addEventListener("click", (event) => {
    event.preventDefault();

    pricingPanel.classList.toggle("pricing-panel-hidden");

    if (!pricingPanel.classList.contains("pricing-panel-hidden")) {
        pricingPanel.scrollIntoView({ behavior: "smooth" });
    }
});

projectsLink.addEventListener("click", (event) => {
    event.preventDefault();

    projectsPanel.classList.toggle("projects-panel-hidden");

    if (!projectsPanel.classList.contains("projects-panel-hidden")) {
        projectsPanel.scrollIntoView({ behavior: "smooth" });
    }
});

startEngagement.addEventListener("click", () => {

    if (sessionStorage.getItem("portfolioEnquirySubmitted") === "true") {
    return;
    }
    engagement.hidden = false;
    footer.hidden = true;

    engagement.scrollIntoView({
        behavior: "smooth"
    });
});

pricingContinue.addEventListener("click", () => {
    selectedPackageInput.value = selectedPackage;

    pricingPanel.classList.add("pricing-panel-hidden");
    engagement.hidden = false;
    footer.hidden = true;

    engagement.scrollIntoView({ behavior: "smooth" });
});

function showQuestions(index) {
    questions.forEach((question) => {
        question.classList.remove("active");
    });

    questions[index].classList.add("active");

    progressText.textContent = `Question ${index + 1} of ${questions.length}`;
    progressBar.value = index + 1;

    previousQuestion.disabled = index === 0;
    nextQuestion.hidden = index === questions.length - 1;
}

showQuestions(0);

nextQuestion.addEventListener("click", () => {

    const currentInputs = questions[currentQuestion].querySelectorAll("input, textarea, select");

    let isValid = true;

    currentInputs.forEach((input) => {
        if (!input.checkValidity()) {
            input.reportValidity();
            isValid = false;
        }
    });

    if (isValid && currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestions(currentQuestion);

    }

});

previousQuestion.addEventListener("click", () => {

    if(currentQuestion > 0){

        currentQuestion--;
        showQuestions(currentQuestion);
    }
})

function resetSubmission() {

    isSubmitting = false;

    submitButton.disabled = false;
    submitButton.textContent = "Submit";

}

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if(isSubmitting){
        return;
    }

    isSubmitting = true;

    submitButton.disabled = true;
    submitButton.textContent = "Submitting..."

    const formData = new FormData(form);
    const answers = Object.fromEntries(formData);

   try {

    const response = await fetch("/", {
        method: "POST",

        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },

        body: new URLSearchParams(formData).toString()

    });

    if (!response.ok) {
        throw new Error("Submission failed");
    }

    console.log("Submission successful");

    sessionStorage.setItem("portfolioEnquirySubmitted", "true");
    startEngagement.disabled = true;

    submissionSuccess.hidden = false;

    document.getElementById("engagement").hidden = true;

    document.querySelector("footer").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

} catch (error) {

    console.error("Submission error:", error);

    resetSubmission();

}
    console.log(Object.fromEntries(formData));

    console.log("Visitor's answers:", answers);
    console.log("Gender:", answers.gender);
    console.log("Project:", answers.project);
    console.log("Name:", answers.fullname);
    console.log("Email:", answers.email);

    console.log("Form submitted");
})