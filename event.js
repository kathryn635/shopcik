// console.log(document.getElementById("list").tagName);
// console.log(`2.script file :${document.readyState}, ${document.getElementById("list")}`);

 const url = "data.json";

// const response = fetch(url)
// .then(res => res.json())
// .then(data => console.log(data));

// // console.log(response);

async function load(url) {
    let data;
    try {
        data = localStorage.getItem("shop");
        if (data) {
            data = JSON.parse(data);
        } else {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`${response.status}: ${response.statusText}`);
            }
            data = await response.json();
        }

        localStorage.setItem("shop", JSON.stringify(data));
        // console.log(data);
    } catch (err) {
        console.log(`Error: ${err.message}`);
    }
}

load(url)