const quotes = [
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "-Winston Churchill-"
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    author: "-Albert Einstein-"
  },
  {
    quote: "Happiness depends upon ourselves.",
    author: "-Aristotle-"
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    author: "-Theodore Roosevelt-"
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "-Eleanor Roosevelt-"
  },
  {
    quote: "Don’t count the days, make the days count.",
    author: "-Muhammad Ali-"
  },
  {
    quote: "The only way to do great work is to love what you do.",
    author: "-Steve Jobs-"
  },
  {
    quote: "Turn your wounds into wisdom.",
    author: "-Oprah Winfrey-"
  },
  {
    quote: "It always seems impossible until it’s done.",
    author: "-Nelson Mandela-"
  },
  {
    quote: "Be yourself; everyone else is already taken.",
    author: "-Oscar Wilde-"
  }
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.classList = "designedtext quote";
quote.style.color = "white";

author.classList = "designedtext author";
author.style.color = "white";

quote.innerHTML = todaysQuote.quote;
author.innerHTML = todaysQuote.author