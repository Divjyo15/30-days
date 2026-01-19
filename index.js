const button = document.getElementById("btn");

button.addEventListener("click", async () => {
  const city = document.getElementById("userText").value;
  if (city === "") {
    document.getElementById("result").innerText = "";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=93fa9624fb3b0beb0924d1dc180839ed&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const temp = data.main.temp;
    const weather = data.weather[0].description;

    document.getElementById("result").innerText =
      `Temperature: ${temp}°C, Weather: ${weather}`;

  }
  catch (error) {
    document.getElementById("result").innerText = "City not found";
  }
});

// Clear result when input is cleared
document.getElementById("userText").addEventListener("input", (e) => {
  if (e.target.value === "") {
    document.getElementById("result").innerText = "";
  }
});