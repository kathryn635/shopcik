const state = { query: "", sortKey: null, sortDir: 1 };
const shop = new Shop();
const url = "/data.json";


const init =async () => {
    try {
        await shop.load();
        refresh();
    } catch (error) {
        showMessage(error.message);
    }
}

document.addEventListener("DOMContentLoaded", init);


const tbody = document.querySelector("tbody");
document.getElementById("search-form").addEventListener("submit", e => e.preventDefault());

// document.getElementById("new-products").addEventListener("click", e => {
//     e.preventDefault();
//     fillProducts(items);
//     refresh();
// })

document.getElementById("q").addEventListener("input", e => {
    state.query = e.target.value;
    refresh();
})



for (const th of document.querySelectorAll("#items th[data-sort]")) {
    th.addEventListener("click", () => {
        const key = th.dataset.sort;
        state.sortDir = state.sortKey === key 
            ? -state.sortDir 
            : 1;
        state.sortKey = key;
        refresh();
    })
}

// refresh();


document
    .getElementById("add-product-form")
    .addEventListener("submit", e => {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);
        const error = document.getElementById("add-product-error");
        try {
            shop.addItem({
                name: data.get("name"),
                price: data.get("price"),
                inStock: data.has("inStock"),
            });
            form.reset();
            error.textContent = "";
            error.classList.add("hidden");
            refresh();
        } catch (err) {
            error.classList.remove("hidden");
            error.innerHTML = err.message;
        }

        // console.log(data.get("name"));
        // console.log(data.has("inStock"));
        // console.log(Object.fromEntries(data));
        // console.log(form.elements.name.value);
        // console.log(form.elements.price.value);
        // console.log(form.elements.inStock.checked);
        
    })

document
    .getElementById("auth")
    .addEventListener("click", e => {
        if (e.target.id === "login-btn") {
            document.getElementById("login-form").classList.toggle("hidden");
        }
        if (e.target.id === "logout-btn") {
            () => shop.logout();
            refresh();
        }
    })

document
    .getElementById("login-form")
    .addEventListener("submit", e => {
        e.preventDefault();
        const form = e.target;
        const error = document.getElementById("login-error");
        try {
            shop.login({
                login: form.elements.login.value.trim(),
                password: form.elements.password.value.trim(),
            })
            form.reset();
            form.classList.add("hidden");
            error.textContent = "";
            error.classList.add("hidden");
            refresh();
        } catch(err) {
            error.textContent = err.message;
            error.classList.remove("hidden");
        }
    })

// document.getElementById("outer").addEventListener("click", () => console.log('outer capture'), true);
// document.getElementById("outer").addEventListener("click", () => console.log('outer bubble'));

// document.getElementById("mid").addEventListener("click", () => console.log('mid capture'), true);
// document.getElementById("mid").addEventListener("click", () => console.log('mid bubble'));

// document.getElementById("inner").addEventListener("click", () => console.log('inner capture'), true);
// document.getElementById("inner").addEventListener("click", (e) => {
//     e.stopPropagation();
//     console.log('inner bubble')
// });

document.querySelector("#items tbody").addEventListener("click", e => {
    const btn = e.target.closest("button.buy");
    if (!btn || btn.disabled) {
        return;
    }
   action(() => shop.buy(Number(btn.closest("tr").dataset.id)));
});


document
    .getElementById("my-list")
    .addEventListener("click", e => {
        const btn = e.target.closest("button.return");
        if (!btn) {
            return;
        }
        const id = Number(btn.closest("li").dataset.id);
        action(() => shop.returnItem(id));
    })
// document.getElementById("btn-ok").addEventListener("click", () => console.log('btn bubble'));



// tbody.append(newRow());

// const rows = [ ...tbody.children ];



// rows.sort((a, b) => a.cells[1].textContent - b.cells[1].textContent);

// console.log(rows);
// tbody.append(...rows);
