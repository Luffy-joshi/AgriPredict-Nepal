
const form = document.getElementById("prediction-form");

const resultDiv = document.getElementById("result");

const predictBtn = document.getElementById("predict-btn");


form.addEventListener("submit", async function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user inputs
    const month = Number(
        document.getElementById("month").value
    );

    const previousPrice = Number(
        document.getElementById("lag-price").value
    );

    // Validate inputs
    if (!month || month < 1 || month > 12) {
        resultDiv.textContent = "Please select a valid month.";
        return;
    }

    if (!Number.isFinite(previousPrice) || previousPrice <= 0) {
        resultDiv.textContent = "Please enter a valid previous price.";
        return;
    }

    // Show loading message
    predictBtn.disabled = true;
    predictBtn.textContent = "Predicting...";
    resultDiv.textContent = "Our ML model is calculating the prediction...";

    try {

        // Send data to FastAPI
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

        // Check API response
        if (!response.ok) {
            throw new Error(
                data.detail?.[0]?.msg || "Prediction failed."
            );
        }

        // Display prediction
        resultDiv.innerHTML = `
            <h3>Prediction Successful!</h3>
            <p>Estimated Tomato Price</p>
            <h2>NPR ${Number(data.predicted_price_npr_per_kg).toFixed(2)}/kg</h2>
        `;

    }  catch (error) {

    resultDiv.innerHTML = `
        <h3>Server Unavailable</h3>
        <p>Unable to connect to AgriPredict API.</p>
        <p>Please make sure the backend server is running.</p>
    `;

} finally {

        // Restore button
        predictBtn.disabled = false;
        predictBtn.textContent = "Predict Tomato Price";

    }

});
