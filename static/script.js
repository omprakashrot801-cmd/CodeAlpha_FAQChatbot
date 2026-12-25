let prompt = document.querySelector("#prompt");
let chatContainer = document.querySelector(".chat-container");
let submitbtn = document.querySelector("#submit");
let imagebtn = document.querySelector("#image");
let imageInput = document.querySelector("#imageInput");

const botImage = "—Pngtree—artificial intelligence learning through reading_15547494.png";

function createChatBox(type, imgSrc, imgId) {
    let box = document.createElement("div");
    box.classList.add(type + "-chat-box");

    let img = document.createElement("img");
    img.src = imgSrc;
    img.id = imgId;

    let area = document.createElement("div");
    area.classList.add(type + "-chat-area");

    if (type === "ai") {
        box.append(img, area);
    } else {
        box.append(area, img);
    }

    chatContainer.appendChild(box);
    return area;
}

function scrollDown() {
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
}

async function sendMessage() {
    let message = prompt.value.trim();
    if (message === "" || submitbtn.disabled) return;

    submitbtn.disabled = true;
    prompt.value = "";

    createChatBox("user", "profile-avatar.png", "userImage").textContent = message;
    let aiArea = createChatBox("ai", botImage, "aiImage");
    aiArea.textContent = "Loading...";

    try {
        // Python server se jawab lana
        let response = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: message })
        });
        let data = await response.json();
        aiArea.textContent = data.answer;
    } catch (error) {
        aiArea.textContent = "Server se connect nahi ho paya.";
    }

    submitbtn.disabled = false;
    scrollDown();
}

prompt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
});
submitbtn.addEventListener("click", sendMessage);

// image button
imagebtn.addEventListener("click", () => {
    imageInput.click();
});

imageInput.addEventListener("change", () => {
    let file = imageInput.files[0];
    if (!file) return;

    let userArea = createChatBox("user", "profile-avatar.png", "userImage");
    let photo = document.createElement("img");
    photo.src = URL.createObjectURL(file);
    photo.style.maxWidth = "200px";
    photo.style.display = "block";
    photo.onload = scrollDown;
    userArea.appendChild(photo);

    let aiArea = createChatBox("ai", botImage, "aiImage");
    aiArea.textContent = "Image mil gayi. Main sirf text wale FAQ sawaalon ka jawab deta hu.";
    imageInput.value = "";
});