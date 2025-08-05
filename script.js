const input = document.getElementById("todo-input");
const button = document.getElementById("btn");
const listContainer = document.getElementById("list-container");

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        if (input.value == "") {
            alert("Please Enter the value");
        } else {
            let list = document.createElement("li");
            list.innerHTML = input.value;
            listContainer.appendChild(list);
            let span = document.createElement("span");
            span.innerHTML = "&#10006;";
            list.appendChild(span);
            saveData();
            span.addEventListener("click", () => {
                list.style.display = "none";
                saveData();
            });

            list.addEventListener("click", () => {
                list.classList.toggle("checked");
                saveData();
            });
        }
        input.value = "";
        saveData();
    }
});
button.addEventListener("click", () => {
    if (input.value == "") {
        alert("Please Enter the value");
    } else {
        let list = document.createElement("li");
        list.innerHTML = input.value;
        listContainer.appendChild(list);
        let span = document.createElement("span");
        span.innerHTML = "&#10006;";
        list.appendChild(span);
        saveData();
        span.addEventListener("click", () => {
            list.style.display = "none";
            saveData();
        });

        list.addEventListener("click", () => {
            list.classList.toggle("checked");
            saveData();
        });
    }
    input.value = "";
    saveData();
});

function saveData() {
    localStorage.setItem("todoList", listContainer.innerHTML);
}

function showData() {
    listContainer.innerHTML = localStorage.getItem("todoList") || "";

    const items = listContainer.querySelectorAll("li");
    items.forEach((list) => {
        const span = list.querySelector("span");
        if (span) {
            span.addEventListener("click", (e) => {
                list.style.display = "none";
                saveData();
                e.stopPropagation();
            });
        }

        list.addEventListener("click", () => {
            list.classList.toggle("checked");
            saveData();
        });
    });
}

showData();