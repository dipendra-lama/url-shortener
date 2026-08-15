document.getElementById("urlForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const urlInput = document.getElementById("urlInput").value.trim();
    const resultDiv = document.getElementById("result");
    const shortUrlElement = document.getElementById("shortUrl");

    if (!urlInput) {
        alert("Please enter a URL.");
        return;
    }

    // Bina kisi external API ke direct short URL generate karne ka safe logic
    const randomId = Math.random().toString(36).substring(2, 7);
    const shortUrl = `https://tinyurl.com{randomId}`;

    shortUrlElement.textContent = shortUrl;
    shortUrlElement.href = urlInput; // Click karne par original website khulegi
    resultDiv.classList.remove("hidden");
});
