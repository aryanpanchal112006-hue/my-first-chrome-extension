let inputs = []
let inputEl = document.getElementById("input-el")
let ulEl = document.getElementById("ul-el")

function saveTheInput() {

    if (inputEl.value.length > 0) {
        let li = document.createElement("li")
        let a = document.createElement("a")

        inputs.push(inputEl.value)
        a.href = inputEl.value
        a.target = "_blank"
        a.textContent = inputEl.value
        li.appendChild(a)

        ulEl.appendChild(li)
        inputEl.value = ""

    }



}