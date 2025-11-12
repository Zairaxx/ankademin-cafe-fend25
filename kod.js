document.querySelector("#namn").innerText = "Ankademin Café";

document.querySelector("#slogan").innerText = "Stockholms no.1 coding café!";

document.body.style.background = "peachpuff";

let prices = document.querySelectorAll("span.pris");

prices.forEach(pris => pris.innerText = "19kr")

let frukostMacka = document.querySelector(".produkt:nth-child(3) .pris")
frukostMacka.innerText = "15 kr"
// prices[2].innerText = "15 kr"

let newProduct = document.querySelector(".produkt:last-child");
//Alternativ 1
newProduct.innerText = "Kanelbulle - "

let newPrice = document.createElement("span");
newPrice.innerText = "10kr"
newPrice.className = "pris";
// newPrice.classList.add("pris");
// newPrice.setAttribute("class","pris");
newProduct.append(newPrice);


//Alternativ 2

// newProduct.innerHTML = `Kanelbulle - <span class='pris'>10kr</span>`

let h3 = document.createElement("h3");
h3.innerText = "Öppettider: Alla dagar kl 18-21"



let p = document.createElement("p");
p.innerText = "Till Ankademin Café är alla välkomna att sitta och koda och ta en mysig fika!"

document.querySelector("#website").append(h3,p);


let allP = document.querySelectorAll("p");

allP.forEach(p => p.style.color = "blue")