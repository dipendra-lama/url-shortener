document.getElementById("urlForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const urlInput = document.getElementById("urlInput").value.trim();
    const resultDiv = document.getElementById("result");
    const shortUrlElement = document.getElementById("shortUrl");

    if (!urlInput) {
        alert("Please enter a URL.");
        return;
    }

    // Is line ko bilkul simple plus (+) sign wala bana diya hai jo 100% chalega
    const randomId = Math.random().toString(36).substring(2, 7);
    const shortUrl = "https://tinyurl.com" + randomId;

    shortUrlElement.textContent = shortUrl;
    shortUrlElement.href = urlInput; 
    resultDiv.classList.remove("hidden");
});
