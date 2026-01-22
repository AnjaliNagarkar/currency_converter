// const URL =" https://official-joke-api.appspot.com/random_joke";
// // let Promise = fetch(URL);
// // console.log(Promise)
// let factp=document.querySelector("#facts")
// console.log(factp)
// let btn = document.querySelector("#btn")
// console.log(btn);

// const MealDB = async ()=>{
//     console.log("feting data.....");
//     let responce =  await fetch(URL);
//     console.log(responce);
//     let data = await responce.json();
//     factp.innerText = data.punchline;
// }
// btn.addEventListener("click",MealDB)

const Base_Url = "https://api.frankfurter.app/latest";

const dropdown = document.querySelectorAll(".dropdown select");
// for (code in countryList){
//     console.log(code,countryList);
// }
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")

for (let select of dropdown) {
    for (currcode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currcode
        newOption.value = currcode;
        if (select.name === "From" && currcode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "To" && currcode === "INR") {
            newOption.selected = "selected";
        }

        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });

}
const updateFlag = (element) => {
    let currcode = element.value;
    let countryCode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;

};
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    console.log(amtval);
    if (amtval == 0 || amtval < 0) {
        console.log("please enter valid amount");
    }
    // console.log(fromcurr.value,tocurr.value);
    const URL = `${Base_Url}?from=${fromcurr.value.toLowerCase()}&to=${tocurr.value.toLowerCase()}`;
    let responce = await fetch(URL);
    let data = await responce.json();
    let rate = data.rates[tocurr.value];
    console.log(rate);
    let finalamt = (amtval * rate).toFixed(2);
    msg.innerText = `${amtval} ${fromcurr.value} = ${finalamt} ${tocurr.value}`;
});