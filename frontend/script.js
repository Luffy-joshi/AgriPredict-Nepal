
const form = document.getElementById("prediction-form");

const resultDiv = document.getElementById("result");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const month = Number(
        document.getElementById("month").value
    );

    const previousPrice = Number(
        document.getElementById("lag-price").value
    );

    resultDiv.textContent = "Predicting...";

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/predict",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    month_number: month,
                    lag_1: previousPrice
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail?.[0]?.msg || "Prediction failed");
        }

        resultDiv.textContent =
            `Predicted Tomato Price: NPR ${data.predicted_price_npr_per_kg}/kg`;

    } catch (error) {

        resultDiv.textContent = "Error: " + error.message;

    }

});
