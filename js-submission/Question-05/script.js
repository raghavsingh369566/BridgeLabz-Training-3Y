
// Declare weather variables
let temperature = 12;
let isRaining = false;
let windSpeed = 25;

// Variable to store the activity suggestion
let suggestion = "";

// Check weather conditions
if (isRaining) {
    suggestion = "Stay indoors with hot coffee.";
}
else if (temperature > 35) {
    suggestion = "Go swimming.";
}
else if (temperature < 15 && windSpeed > 20) {
    suggestion = "Too cold and windy — stay home.";
}
else {
    suggestion = "Perfect day for a walk.";
}

// Display weather details on browser
document.getElementById("weatherResult").innerHTML = `
    <h3>Today's Weather Details</h3>
    <p>Temperature: ${temperature}°C</p>
    <p>Is it Raining? ${isRaining ? "Yes" : "No"}</p>
    <p>Wind Speed: ${windSpeed} km/h</p>
    <hr>
    <h3>Activity Suggestion:</h3>
    <p>${suggestion}</p>
`;
