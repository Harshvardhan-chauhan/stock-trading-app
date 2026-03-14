// Redirect if not logged in
if(localStorage.getItem('loggedIn') !== 'true') {
  window.location.href = 'login.html';
}

// Get current user
const user = JSON.parse(localStorage.getItem('currentUser'));
document.getElementById('welcome').textContent = `Welcome, ${user.name}!`;

// Sample stock data
let stocks = [
  { symbol: "AAPL", price: 150 },
  { symbol: "GOOGL", price: 2800 },
  { symbol: "AMZN", price: 3500 },
  { symbol: "TSLA", price: 720 }
];

// Portfolio
let portfolio = JSON.parse(localStorage.getItem('portfolio')) || {};

// DOM elements
const stocksDiv = document.getElementById('stocks');
const portfolioDiv = document.getElementById('portfolio');

// Render stock list once
stocks.forEach(stock => {
  const div = document.createElement('div');
  div.className = 'stock-item';
  div.id = `stock-${stock.symbol}`;
  div.innerHTML = `
    ${stock.symbol}: $<span class="price">${stock.price}</span> 
    <button onclick="buyStock('${stock.symbol}')">Buy</button>
    <button onclick="sellStock('${stock.symbol}')">Sell</button>
  `;
  stocksDiv.appendChild(div);
});

// Render portfolio function
function renderPortfolio() {
  portfolioDiv.innerHTML = '';
  if(Object.keys(portfolio).length === 0) {
    portfolioDiv.textContent = 'You do not own any stocks yet.';
    return;
  }
  for(let symbol in portfolio) {
    const div = document.createElement('div');
    div.className = 'stock-item';
    div.textContent = `${symbol}: ${portfolio[symbol]} shares`;
    portfolioDiv.appendChild(div);
  }
}
renderPortfolio();

// Update stock prices without rebuilding elements
function updatePrices() {
  stocks.forEach(stock => {
    stock.price = (parseFloat(stock.price) + (Math.random()*10-5)).toFixed(2);
    const priceSpan = document.querySelector(`#stock-${stock.symbol} .price`);
    priceSpan.textContent = stock.price;
  });
}

// Buy stock
window.buyStock = function(symbol) {
  let stock = stocks.find(s => s.symbol === symbol);
  if(!portfolio[symbol]) portfolio[symbol] = 0;
  portfolio[symbol] += 1;
  localStorage.setItem('portfolio', JSON.stringify(portfolio));
  renderPortfolio();
  alert(`Bought 1 share of ${symbol} at $${stock.price}`);
}

// Sell stock
window.sellStock = function(symbol) {
  if(!portfolio[symbol] || portfolio[symbol] === 0) {
    alert(`You do not own any shares of ${symbol}`);
    return;
  }
  let stock = stocks.find(s => s.symbol === symbol);
  portfolio[symbol] -= 1;
  if(portfolio[symbol] === 0) delete portfolio[symbol];
  localStorage.setItem('portfolio', JSON.stringify(portfolio));
  renderPortfolio();
  alert(`Sold 1 share of ${symbol} at $${stock.price}`);
}

// Update every 2 seconds
setInterval(updatePrices, 2000);

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
});