let title = document.getElementById("title")
let price = document.getElementById("price")
let taxes = document.getElementById("taxes")
let ads = document.getElementById("ads")
let discount = document.getElementById("discount")
let total = document.getElementById("total")
let count = document.getElementById("count")
let category = document.getElementById("category")
let submit = document.getElementById("submit")

// varible of update
let mpp;

// get total
function gettotal() {
    if (price.value != "") {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "rgb(40, 23, 22)"
    } else {
        total.style.background = "rgb(160, 12, 1)"
        total.innerHTML = "";
    }


}
// varible of arry of object
let datepro;

// localstorage(date) to datepro
if (localStorage.getItem("products")) {
    datepro = JSON.parse(localStorage.getItem("products"))

} else {
    datepro = [];
}

// mood of submit.onclick
let su_mood = "create"


// onclick to (create,update,clean, object,localstoradge )
submit.onclick = function () {
    newpro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,


    }
    if (title.value != "" && category.value != "" && count.value <= 100 && count.value >= 2) {
        if (su_mood === "create") {
            datepro.push(newpro)
            cleandate()
       

        } else {
            datepro[mpp].title = title.value
            datepro[mpp].price = price.value
            datepro[mpp].taxes = taxes.value
            datepro[mpp].ads = ads.value
            datepro[mpp].discount = discount.value
            datepro[mpp].category = category.value
            datepro[mpp].count = count.value
            submit.innerHTML = "create"
            su_mood = "create"
            cleandate()
           

        }


    } else {
        alert(" ممكن تملئ الفراغات الشروط غير متحققه")
    }

    




localStorage.setItem("products", JSON.stringify(datepro))
createdate()


}

// clean date
function cleandate() {
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}
// create date

function createdate() {
    product = ""
    for (let i = 0; i < datepro.length; i++) {
        product += `
            <tr>
                <td>${i}</td>
                <td>${datepro[i].title}</td>
                <td>${datepro[i].price}</td>
                <td>${datepro[i].taxes}</td>
                <td>${datepro[i].ads}</td>
                <td>${datepro[i].discount}</td>
                <td>${datepro[i].total}</td>
                <td>${datepro[i].category}</td>
                <td>${datepro[i].count}</td>
                
                <td><button onclick="updatedate(${i})">update</button></td>
                <td><button onclick="delatedate(${i})">delate</button></td>
                <td><button onclick="buying(${i})">buying</button></td>
            </tr>
                    `

    }
    document.getElementById("tbody").innerHTML = product;


    if (datepro.length > 0) {
        document.getElementById("delateall").innerHTML = `
        <button onclick="delateall()">delate all(${datepro.length})</button>
        `

    } else {
        document.getElementById("delateall").innerHTML = ""

    }
}


createdate()

// delate date
function delatedate(i) {
    datepro.splice(i, 1)
    localStorage.products = JSON.stringify(datepro)
    createdate()

}
// delate all
function delateall() {
    datepro.splice(0)
    localStorage.products = JSON.stringify(datepro)

    createdate()
}

// update date
function updatedate(i) {
    title.value = datepro[i].title;
    price.value = datepro[i].price;
    taxes.value = datepro[i].taxes;
    ads.value = datepro[i].ads;
    discount.value = datepro[i].discount;
    category.value = datepro[i].category;
    count.value = datepro[i].count;
    mpp = i;
    su_mood = "update"
    submit.innerHTML = "update"
    // count.style.display = "none"


}
// buying--------------
function buying(i) {
    if (+datepro[i].count > 1) {
        datepro[i].count = +datepro[i].count - 1
        localStorage.products = JSON.stringify(datepro)
        createdate()

    } else {
        alert(`
            Sorry, you cant because the (${datepro[i].title}) is sold out.
                            ☠(${datepro[i].count})☠
            
            `)

    }



}

// mood of search
let se_mood = "title";

// varible of search
let search = document.getElementById("search")

// create varible_search
function searchmood(id) {
    if (id === "searchtitle") {
        se_mood = "title"


    } else {
        se_mood = "category"

    }

    search.focus()


}

// search of date
function searchproduct() {
    product = ""
    if (se_mood === "title") {
        for (let i = 0; i < datepro.length; i++) {
            if (datepro[i].title.includes(search.value)) {
                product += `
            <tr>
                <td>${i}</td>
                <td>${datepro[i].title}</td>
                <td>${datepro[i].price}</td>
                <td>${datepro[i].taxes}</td>
                <td>${datepro[i].ads}</td>
                <td>${datepro[i].discount}</td>
                <td>${datepro[i].total}</td>
                <td>${datepro[i].category}</td>
                
                <td><button onclick="updatedate(${i})">update</button></td>
                <td><button onclick="delatedate(${i})">delate</button></td>
                <td><button onclick="buying(${i})">buying</button></td>
            </tr>
                    `
            }
        }
    } else {
        for (let i = 0; i < datepro.length; i++) {
            if (datepro[i].category.includes(search.value)) {
                product += `
            <tr>
                <td>${i}</td>
                <td>${datepro[i].title}</td>
                <td>${datepro[i].price}</td>
                <td>${datepro[i].taxes}</td>
                <td>${datepro[i].ads}</td>
                <td>${datepro[i].discount}</td>
                <td>${datepro[i].total}</td>
                <td>${datepro[i].category}</td>
                
                <td><button onclick="updatedate(${i})">update</button></td>
                <td><button onclick="delatedate(${i})">delate</button></td>
                <td><button onclick="buying(${i})">buying</button></td>

            </tr>
                    `
            }
        }

    }
    document.getElementById("tbody").innerHTML = product;


}