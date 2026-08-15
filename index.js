document.getElementById("urlForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const urlInput = document.getElementById("urlInput").value.trim();
    const resultDiv = document.getElementById("result");
    const shortUrlElement = document.getElementById("shortUrl");

    if (!urlInput) {
        alert("Please enter a URL.");
        return;
    }

    // TinyURL API use kar rahe hain jo bilkul stable hai
    const apiUrl = `https://tinyurl.com{encodeURIComponent(urlInput)}`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.text();
        })
        .then(shortUrl => {
            if (shortUrl.startsWith("http")) {
                shortUrlElement.textContent = shortUrl;
                shortUrlElement.href = shortUrl;
                resultDiv.classList.remove("hidden");
            } else {
                alert("Unable to shorten the URL.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Unable to connect to the URL shortening service. Please try again.");
        });
});
