let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1/20;

function moveBackground(event) {
    const shapes = document.querySelectorAll(".shape");
    const x = event.clientX * scaleFactor;
    const y =event.clientY * scaleFactor;
    
    for(let i=0; i < shapes.length; ++i) {
        const isOdd = i %2 !== 0;
        const boolInt = isOdd ? -1 : 1;
        shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`
       
    }
}

function toggleContrast(){
    contrastToggle = !contrastToggle;
    if (contrastToggle) {
        document.body.classList.add("dark-theme")
    }
    else {
        document.body.classList.remove("dark-theme")
    }
}

function contact(event) {
    event.preventDefault();

    const form = event.target;
    const loading = document.querySelector(".modal__overlay--loading");
    const success = document.querySelector(".modal__overlay--success");
    const submitButton = document.querySelector("#contact__submit");

    success.classList.remove("modal__overlay--visible");
    loading.classList.add("modal__overlay--visible");
    submitButton.disabled = true;

    emailjs
        .sendForm(
            "service_teyci66",
            "template_1pk6ci9",
            form
        )
        .then(() => {
            success.classList.add("modal__overlay--visible");
            form.reset();
        })
        .catch((error) => {
            console.error("EmailJS error:", error);

            alert(
                 "The email service is temporarily unavailable. Please contact me directly at npaliakova@gmail.com."
            );
        })
        .finally(() => {
            loading.classList.remove("modal__overlay--visible");
            submitButton.disabled = false;
        });
}

function toggleModal() {
    if (isModalOpen) {
        isModalOpen = false;
        document.body.classList.remove("modal--open");

        return;
    }

    // Reset modal overlays before reopening
    document
        .querySelector(".modal__overlay--success")
        .classList.remove("modal__overlay--visible");

    document
        .querySelector(".modal__overlay--loading")
        .classList.remove("modal__overlay--visible");

    isModalOpen = true;
    document.body.classList.add("modal--open");
}