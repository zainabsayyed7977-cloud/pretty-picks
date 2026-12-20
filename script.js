

// LOGIN AND SIGNUP

function showSignup(event) {
    event.preventDefault();
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("signupBox").style.display = "block";
}

function showLogin(event) {
    event.preventDefault();
    document.getElementById("signupBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

function signupUser(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    alert("Welcome to Pretty Picks, " + name + "!");
    showLogin(event);
}

function loginUser(event) {
    event.preventDefault();
    window.location.href = "home.html";
}


// SAVE BUTTON


function savePin(button) {

    const pin = button.closest(".pin");

    const title = pin.querySelector("h3").innerText;
    const image = pin.querySelector("img").src;

    let savedPins = JSON.parse(
        localStorage.getItem("savedPins")
    ) || [];

    const existing = savedPins.find(
        item => item.title === title
    );

    if (existing) {

        savedPins = savedPins.filter(
            item => item.title !== title
        );

        button.innerText = "♡ Save";

    } else {

        savedPins.push({
            title: title,
            image: image
        });

        button.innerText = "♥ Saved";
    }

    localStorage.setItem(
        "savedPins",
        JSON.stringify(savedPins)
    );
}


// DISPLAY SAVED PINS

function loadSavedPins() {

    const gallery = document.getElementById("savedGallery");

    if (!gallery) return;

    const savedPins = JSON.parse(
        localStorage.getItem("savedPins")
    ) || [];

    const emptyMessage =
        document.getElementById("emptyMessage");

    gallery.innerHTML = "";

    emptyMessage.style.display =
        savedPins.length === 0 ? "block" : "none";

    savedPins.forEach(function(pin) {

        gallery.innerHTML += `
            <div class="pin">
                <img src="${pin.image}" alt="Saved inspiration">
                <h3>${pin.title}</h3>
                <button onclick="removePin('${encodeURIComponent(pin.title)}')">
                    Remove ♡
                </button>
            </div>
        `;
    });
}


// REMOVE SAVED PIN

function removePin(encodedTitle) {

    const title = decodeURIComponent(encodedTitle);

    let savedPins = JSON.parse(
        localStorage.getItem("savedPins")
    ) || [];

    savedPins = savedPins.filter(
        pin => pin.title !== title
    );

    localStorage.setItem(
        "savedPins",
        JSON.stringify(savedPins)
    );

    loadSavedPins();
}


// LOAD SAVED PINS WHEN PAGE OPENS

loadSavedPins();



// LIKE BUTTON

function likePin(button) {
    if (button.innerText.includes("Like")) {
        button.innerText = "♥ Liked";
        button.style.color = "#d63375";
    } else {
        button.innerText = "♡ Like";
        button.style.color = "#8c4262";
    }
}


// CATEGORY FILTER


function filterPins(category) {
    const pins = document.querySelectorAll(".pin, .pin-card");

    pins.forEach(function(pin) {
        const pinCategory = (
            pin.getAttribute("data-category") || ""
        ).trim().toLowerCase();

        if (
            category.toLowerCase() === "all" ||
            pinCategory === category.trim().toLowerCase()
        ) {
            pin.style.display = "";
        } else {
            pin.style.display = "none";
        }
    });
}

// SEARCH FUNCTION

const search = document.getElementById("search");

if (search) {
    search.addEventListener("input", function() {
        const value = search.value.toLowerCase();

        document.querySelectorAll(".pin").forEach(function(pin) {
            const title = pin.querySelector("h3").innerText.toLowerCase();

            pin.style.display = title.includes(value)
                ? "inline-block"
                : "none";
        });
    });
}


// CREATE AND PUBLISH YOUR OWN PINS

const pinForm = document.getElementById("pinForm");

if (pinForm) {
    pinForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const imageFile = document.getElementById("pinImage").files[0];
        const title = document.getElementById("pinTitle").value;
        const description = document.getElementById("pinDescription").value;
        const category = document.getElementById("pinCategory").value;

        if (!imageFile) {
            alert("Please select a picture!");
            return;
        }

        // Keep uploaded pictures reasonably small for browser storage
        if (imageFile.size > 1.5 * 1024 * 1024) {
            alert("Please choose an image smaller than 1.5 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            const newPin = {
             title: title,
             description: description,
             category: category,
             image: reader.result
           };

            let myPins = JSON.parse(
                localStorage.getItem("myPins") || "[]"
            );

            myPins.push(newPin);

            try {
                localStorage.setItem("myPins", JSON.stringify(myPins));
                alert("Your pin has been published! 💗");
                window.location.href = "home.html";
            } catch (error) {
                alert("Storage is full. Try a smaller image.");
            }
        };

        reader.readAsDataURL(imageFile);
    });
}


// SHOW YOUR PINS ON THE HOMEPAGE


function displayMyPins() {
    const gallery = document.getElementById("pinGallery");

    if (!gallery) {
        console.log("Gallery not found!");
        return;
    }

    const myPins = JSON.parse(
        localStorage.getItem("myPins") || "[]"
    );

    myPins.forEach(function(pin) {
        const card = document.createElement("div");

        card.className = "pin pin-card";
        card.setAttribute("data-category", pin.category || "");

        const image = document.createElement("img");
        image.src = pin.image;
        image.alt = pin.title;

        const heading = document.createElement("h3");
        heading.textContent = pin.title;

        const desc = document.createElement("p");
        desc.textContent = pin.description || "";

        const saveButton = document.createElement("button");
        saveButton.textContent = "♡ Save";
        saveButton.onclick = function() {
            savePin(saveButton);
        };

        const likeButton = document.createElement("button");
        likeButton.textContent = "♡ Like";
        likeButton.onclick = function() {
            likePin(likeButton);
        };

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(desc);
        card.appendChild(saveButton);
        card.appendChild(likeButton);

        gallery.appendChild(card);
    });
}

displayMyPins();


// IMAGE PREVIEW

const imageInput = document.getElementById("pinImage");

if (imageInput) {
    imageInput.addEventListener("change", function() {
        const file = this.files[0];
        const preview = document.getElementById("imagePreview");

        if (file) {
            preview.src = URL.createObjectURL(file);
            preview.style.display = "block";
        }
    });
}       