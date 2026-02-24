async function shortenUrl() {
    const longUrl = document.getElementById("longUrl").value;
    if (!longUrl) {
        alert("Please enter a URL");
        return;
    }

    const response = await fetch("/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: longUrl })
    });

    const data = await response.json();

    document.getElementById("result").innerHTML =
        `<p>Short URL:</p>
         <a href="${data.shortUrl}" target="_blank">${data.shortUrl}</a>
         <br><br>
         <button onclick="copyLink('${data.shortUrl}')">Copy</button>`;
}

function copyLink(url) {
    navigator.clipboard.writeText(url);
    alert("Copied to clipboard!");
}