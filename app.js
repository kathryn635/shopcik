const btn = document.getElementById("toggle");

btn.onclick = () => console.log("btn on click");

const showMsg = () => {
    const msg = document.getElementById("msg");
    if (msg.classList.contains("hidden")) {
        msg.classList.remove("hidden");
    }
}

const hiddenMsg = () => {
    if (!msg.classList.contains("hidden")) {
        msg.classList.add("hidden");
    }
    setTimeout(hiddenMsg, 10000);
}

btn.addEventListener("click", showMsg);
hiddenMsg();

const link = document.querySelector(".link");
link.addEventListener("click", event => {
    event.preventDefault();
})

link.addEventListener("click", showMsg, { once: true });

document.addEventListener("keydown", e => {
    // console.log("event code -> ", e.code);
    // console.log("event key -> ", e.key);

    if (e.key === "Escape") {
        hiddenMsg();
    }
    
})

// setTimeout(() => link.removeEventListener("click", showMsg), 10000);