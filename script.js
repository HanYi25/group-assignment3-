/* ==========================================
   HERO AND REVIEW SLIDERS
========================================== */

let currentSlide = 0;
let currentReview = 0;
let slides = [];
let reviewTimer;

const reviews = [
    {
        name: "Aiman",
        course: "Interactive Media Student",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces",
        text: "Very easy to rent and the equipment was in excellent condition."
    },
    {
        name: "Nurul",
        course: "Communication Student",
        photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces",
        text: "Affordable and convenient. Highly recommended for every student."
    },
    {
        name: "Hakim",
        course: "Engineering Student",
        photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=faces",
        text: "Simple booking process and friendly customer service."
    },
    {
        name: "Mei Ling",
        course: "Business Student",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces",
        text: "The equipment was clean, well maintained and worth every ringgit."
    },
    {
        name: "Farhan",
        course: "Photography Student",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces",
        text: "The camera quality was excellent and helped me complete my assignment."
    }
];

function showSlide(index) {
    if (slides.length === 0) {
        return;
    }

    slides[currentSlide].classList.remove("active");
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

function displayReview(direction = 1) {
    const reviewCard = document.querySelector(".review-card");
    const reviewPhoto = document.getElementById("reviewPhoto");
    const reviewName = document.getElementById("reviewName");
    const reviewCourse = document.getElementById("reviewCourse");
    const reviewText = document.getElementById("reviewText");

    if (!reviewCard || !reviewPhoto || !reviewName || !reviewCourse || !reviewText) {
        return;
    }

    const exitClass = direction >= 0 ? "slide-out-left" : "slide-out-right";
    const enterClass = direction >= 0 ? "slide-in-right" : "slide-in-left";

    reviewCard.classList.add(exitClass);

    setTimeout(() => {
        const review = reviews[currentReview];

        reviewPhoto.src = review.photo;
        reviewPhoto.alt = review.name + " profile picture";
        reviewName.innerHTML = review.name;
        reviewCourse.innerHTML = review.course;
        reviewText.innerHTML = review.text;

        reviewCard.classList.remove(exitClass);
        reviewCard.classList.add(enterClass);

        setTimeout(() => {
            reviewCard.classList.remove(enterClass);
        }, 30);
    }, 250);
}

function changeReview(direction) {
    currentReview = (currentReview + direction + reviews.length) % reviews.length;
    displayReview(direction);
    restartReviewAutoSlide();
}

function restartReviewAutoSlide() {
    clearInterval(reviewTimer);
    reviewTimer = setInterval(() => {
        currentReview = (currentReview + 1) % reviews.length;
        displayReview(1);
    }, 4500);
}

function updateOptions() {
    const category = document.getElementById("category");
    const model = document.getElementById("model");
    const modelContainer = document.getElementById("modelContainer");

    if (!category || !model || !modelContainer) {
        return;
    }

    const options = {
        camera: ["Sony ZV-E10", "Canon EOS M50", "Nikon Z30"],
        drone: ["DJI Mini 4 Pro", "DJI Air 3", "DJI Avata 2"],
        tripod: ["Compact Tripod", "Flexible Tripod", "Heavy Duty Tripod"],
        microphone: ["DJI Mic 3", "Wireless Lavalier Mic", "Shotgun Microphone"],
        phone: ["Smartphone Rental - RM18 / Day", "Content Phone Kit - RM22 / Day"],
        tablet: ["Tablet Rental - RM20 / Day", "Tablet with Stylus - RM25 / Day"],
        laptop: ["Laptop Rental - RM35 / Day", "Laptop for Editing - RM45 / Day"],
        package: [
            "Content Creator Package - Sony Camera + Tripod + Microphone - RM40 / Day",
            "Travel Package - GoPro Hero 12 + Drone - RM30 / Day",
            "Photography Package - Camera + Lens + Flashlight - RM50 / Day",
            "Student Essentials Package - Drone + Camera - RM35 / Day"
        ]
    };

    model.innerHTML = "";

    if (!category.value || !options[category.value]) {
        modelContainer.style.display = "none";
        return;
    }

    options[category.value].forEach((item) => {
        const option = document.createElement("option");
        option.textContent = item;
        option.value = item;
        model.appendChild(option);
    });

    modelContainer.style.display = "block";
}

function submitForm() {
    const phoneNumber = document.getElementById("phoneNumber");

    if (phoneNumber && !/^[0-9]+$/.test(phoneNumber.value)) {
        phoneNumber.setCustomValidity("Please key in numbers only, not alphabets.");
        phoneNumber.reportValidity();
        return false;
    }

    const bookingDetails = [
        "New UniRent Booking",
        "",
        "Full Name: " + getFormValue("fullName"),
        "Student ID: " + getFormValue("studentID"),
        "Phone Number: " + getFormValue("phoneNumber"),
        "Student Email: " + getFormValue("studentEmail"),
        "Rental Category: " + getFormValue("category"),
        "Item / Package: " + getFormValue("model"),
        "Preferred Colour: " + getFormValue("color"),
        "Rental Date: " + getFormValue("rentalDate"),
        "Return Date: " + getFormValue("returnDate"),
        "Additional Remarks: " + getFormValue("remarks")
    ].join("\n");

    const gmailLink = "https://mail.google.com/mail/?view=cm&fs=1"
        + "&to=" + encodeURIComponent("s251570007@studentmail.unimap.edu.my")
        + "&su=" + encodeURIComponent("New UniRent Booking")
        + "&body=" + encodeURIComponent(bookingDetails);

    showBookingPopup();

    setTimeout(() => {
        window.open(gmailLink, "_blank");
    }, 600);

    return false;
}

function getFormValue(id) {
    const field = document.getElementById(id);

    if (!field) {
        return "-";
    }

    if (field.options && field.selectedIndex >= 0) {
        return field.options[field.selectedIndex].text;
    }

    return field.value || "-";
}

function showBookingPopup() {
    const popup = document.getElementById("bookingPopup");

    if (popup) {
        popup.style.display = "flex";
    }
}

function closeBookingPopup() {
    const popup = document.getElementById("bookingPopup");

    if (popup) {
        popup.style.display = "none";
    }
}

function filterPhoneNumber() {
    const phoneNumber = document.getElementById("phoneNumber");
    const phoneError = document.getElementById("phoneError");

    if (!phoneNumber || !phoneError) {
        return;
    }

    const numberOnly = phoneNumber.value.replace(/[^0-9]/g, "");
    const hasInvalidCharacters = phoneNumber.value !== numberOnly;

    phoneNumber.value = numberOnly;
    phoneError.style.display = hasInvalidCharacters ? "block" : "none";
    phoneNumber.setCustomValidity("");
}

document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector("nav");

    if (nav) {
        const navList = nav.querySelector(":scope > ul");

        if (navList) {
            const navToggle = document.createElement("button");
            navToggle.className = "nav-toggle";
            navToggle.type = "button";
            navToggle.setAttribute("aria-label", "Open navigation menu");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.innerHTML = "<span></span><span></span><span></span>";
            nav.insertBefore(navToggle, navList);

            const closeNavigation = () => {
                nav.classList.remove("nav-open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.setAttribute("aria-label", "Open navigation menu");
            };

            navToggle.addEventListener("click", () => {
                const isOpen = nav.classList.toggle("nav-open");
                navToggle.setAttribute("aria-expanded", String(isOpen));
                navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            });

            navList.addEventListener("click", (event) => {
                if (event.target.closest("a")) {
                    closeNavigation();
                }
            });

            document.addEventListener("click", (event) => {
                if (!nav.contains(event.target)) {
                    closeNavigation();
                }
            });

            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape") {
                    closeNavigation();
                    navToggle.focus();
                }
            });

            window.addEventListener("resize", () => {
                if (window.innerWidth > 900) {
                    closeNavigation();
                }
            });
        }
    }

    slides = Array.from(document.querySelectorAll(".slide"));

    if (slides.length > 0) {
        setInterval(() => {
            changeSlide(1);
        }, 4000);
    }

    displayReview(1);
    restartReviewAutoSlide();

    const phoneNumber = document.getElementById("phoneNumber");

    if (phoneNumber) {
        phoneNumber.addEventListener("input", filterPhoneNumber);
    }

    /* ==========================================
       STATISTICS COUNTER
    ========================================== */

    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0) {
        const animateCounters = () => {
            counters.forEach((counter) => {
                const target = +counter.getAttribute("data-target");
                const count = +counter.innerText;
                const increment = target / 100;

                const updateCount = () => {
                    const current = +counter.innerText;
                    if (current < target) {
                        counter.innerText = Math.ceil(current + increment);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
            });
        };

        const observerOptions = {
            threshold: 0.4
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const statsSection = document.querySelector(".statistics");
        if (statsSection) {
            observer.observe(statsSection);
        }
    }
});

// === Coze AI ===
document.addEventListener('DOMContentLoaded', () => {
  const chatIcon = document.getElementById('coze-chat-icon');
  const chatBox = document.getElementById('coze-chat-box');
  const closeBtn = document.getElementById('coze-close-btn');

  if (chatIcon && chatBox && closeBtn) {
    // still appear button after tap on icon to appear chat
    chatIcon.addEventListener('click', () => {
      chatBox.style.display = 'flex';
    });

    // hide chat after tap on close
    closeBtn.addEventListener('click', () => {
      chatBox.style.display = 'none';
    });
  }
});
