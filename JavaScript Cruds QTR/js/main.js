let title = document.getElementById("title")
let price = document.getElementById("price")
let taxes = document.getElementById("taxes")
let ads = document.getElementById("ads")
let discount = document.getElementById("discount")
let total = document.getElementById("total")
let count = document.getElementById("count")
let category = document.getElementById("category")
let submet = document.getElementById("submst")
let mood = "create"
let temp
let cuurrentIndex

function getTotal() {
    if (price.value != "") {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value
        total.innerHTML = result
        total.style.background = "#040"
    }
    else {
        total.innerHTML = ""
        total.style.background = "#a00d02"
    }
}

let dataPro;
if (localStorage.product != nuII) {
    dataPro = JSON.parse(localStorage.product)
}
else {
    dataPro = []
}
submst.onclick = function () {
    let newPro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    }
}

if (mood === "create") {
    if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
            dataPro.push(newPro)
        }
    }
    else {
        dataPro.push(newPro)
    }
}



else{
    dataPro[cuurrentIndex]=newPro
    mood="create"
    submet.innerHTML="create"
    count.style.display="block"
}











