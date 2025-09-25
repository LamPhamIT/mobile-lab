const apiKey = "03b81254718c48b4a956100fd850ffd4"; 

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Vui lòng nhập tên thành phố!");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("weather").innerHTML = "❌ Không tìm thấy thành phố!";
      return;
    }

    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("weather").innerHTML = `
      <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <img class="icon" src="${icon}" alt="${data.weather[0].description}">
        <p class="temp">${data.main.temp}°C</p>
        <p>${data.weather[0].description}</p>
      </div>
    `;
  } catch (err) {
    console.error(err);
    document.getElementById("weather").innerHTML = "⚠️ Lỗi khi lấy dữ liệu!";
  }
}

// PWA service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker đã đăng ký"))
    .catch(err => console.error("Lỗi SW:", err));
}
