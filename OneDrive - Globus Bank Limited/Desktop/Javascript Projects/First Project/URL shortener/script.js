const ACCESS_TOKEN = "YOUR_BITLY_ACCESS_TOKEN"

async function shortenUrl(params){
    const longUrl = document.getElementById("longUrl").value;
    const apiUrl = "https://api-ssl.bitly.com/v4/shorten";

    if(longUrl){
        alert("Please enter a URL.");
        return;
    }

    const headers ={
        "AUTHORIZE": `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json"
    };

    const data ={
        longUrl: longUrl
    };

    try{
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(data)
        })
    }
}