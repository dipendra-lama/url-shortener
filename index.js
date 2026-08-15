document.getElementById("urlForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const urlInput = document.getElementById("urlInput").value.trim();
    const resultDiv = document.getElementById("result");
    const shortUrlElement = document.getElementById("shortUrl");

    if (!urlInput) {
        alert("Please enter a URL.");
        return;
    }

    let validUrl;

    try {
        validUrl = new URL(urlInput);

        if (validUrl.protocol !== "http:" && validUrl.protocol !== "https:") {
            throw new Error("Invalid protocol");
        }
    } catch (error) {
        alert("Please enter a valid URL starting with http:// or https://");
        return;
    }

    const callbackName = "shortenCallback_" + Date.now();

    window[callbackName] = function (data) {
        if (data.shorturl) {
            shortUrlElement.textContent = data.shorturl;
            shortUrlElement.href = data.shorturl;
            resultDiv.classList.remove("hidden");
        } else if (data.errormessage) {
            alert("Error: " + data.errormessage);
        } else {
            alert("Unable to shorten the URL.");
        }

        delete window[callbackName];
        script.remove();
    };

    const script = document.createElement("script");

    script.src =
        "https://is.gd/create.php?format=json" +
        "&callback=" + encodeURIComponent(callbackName) +
        "&url=" + encodeURIComponent(validUrl.href);

    script.onerror = function () {
        alert("Unable to connect to the URL shortening service.");

        delete window[callbackName];
        script.remove();
    };

    document.body.appendChild(script);
});
