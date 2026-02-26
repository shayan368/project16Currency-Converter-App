const BASE_URL = "https://v6.exchangerate-api.com/v6/1747f88b0e990e89f1b9d8b3/latest";

const btn = document.querySelector("form button");
const dropdown = document.querySelectorAll(".dropdown select");

for (let select of dropdown) {
    for (code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;

        if (select.name === "from" && code === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && code === "PKR") {
            newOption.selected = "selected";
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update flag image

const updateFlag = (element) => {
    let code = element.value;
    let countryCode = countryList[code];
    let newImgSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newImgSrc;
};

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amountInput = document.querySelector(".amount input");
    let amtVal = amountInput.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amountInput.value = "1";
    }

    let fromCurrency = document.querySelector(".from select").value;
    let toCurrency = document.querySelector(".to select").value;
    const finalURL = `${BASE_URL}/${fromCurrency}`;

    
    try {
        const response = await axios.get(finalURL);
        let rate = response.data.conversion_rates[toCurrency];
        // console.log(rate)
        let convertedAmount = (amtVal * rate);
        const result = document.querySelector(".result");
        result.innerText = `${amtVal} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    }
    catch (error) {
        console.error("Error fetching data:", error);
    }
});
