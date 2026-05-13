let quote = document.getElementById("quote");
let author = document.getElementById("author");
let quoteBtn = document.getElementById("quoteBtn");

async function getQuote() {

  quote.textContent = "Loading quote...";
  author.textContent = "";

  let response = await fetch(
    "https://api.quotable.io/random"
  );

  let data = await response.json();

  quote.textContent = data.content;

  author.textContent = "- " + data.author;
}

quoteBtn.addEventListener("click", function () {
  getQuote();
});
