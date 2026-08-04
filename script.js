const castButton = document.getElementById('castButton');

const triesSpan = document.getElementById('tries');
const catchesSpan = document.getElementById('catches');
const successRateSpan = document.getElementById('successRate');

const catchCard = document.getElementById('catchCard');
const catchContent = document.getElementById('catchContent');
const closeCard = document.getElementById('closeCard');

let tries = 0;
let catches = 0;

const fishList = [
  {
    name: "Plotice",
    emoji: "🐟",
    rarity: "Common",
    chance: 40,
    minWeight: 0.2,
    maxWeight: 1.0,
    minLength: 10,
    maxLength: 25,
    value: 5,
    description: "Malá, běžná ryba."
  },
  {
    name: "Okoun",
    emoji: "🐠",
    rarity: "Uncommon",
    chance: 25,
    minWeight: 0.3,
    maxWeight: 1.5,
    minLength: 15,
    maxLength: 30,
    value: 12,
    description: "Dravá ryba, oblíbená mezi rybáři."
  },
  {
    name: "Kapr",
    emoji: "🐡",
    rarity: "Rare",
    chance: 20,
    minWeight: 1.0,
    maxWeight: 8.0,
    minLength: 30,
    maxLength: 70,
    value: 30,
    description: "Velká ryba, často trofejní."
  },
  {
    name: "Sumec",
    emoji: "🐋",
    rarity: "Epic",
    chance: 10,
    minWeight: 5.0,
    maxWeight: 40.0,
    minLength: 60,
    maxLength: 150,
    value: 80,
    description: "Obří ryba, skutečná výzva."
  },
  {
    name: "Zlatá rybka",
    emoji: "🐳",
    rarity: "Legendary",
    chance: 5,
    minWeight: 0.1,
    maxWeight: 0.3,
    minLength: 5,
    maxLength: 10,
    value: 200,
    description: "Extrémně vzácná ryba."
  }
];

function cast() {
  tries++;

  const roll = Math.random() * 100;
  let cumulative = 0;
  let caughtFish = null;

  for (const fish of fishList) {
    cumulative += fish.chance;
    if (roll <= cumulative) {
      caughtFish = fish;
      break;
    }
  }

  if (!caughtFish) {
    updateStats();
    return;
  }

  catches++;

  const weight = (Math.random() * (caughtFish.maxWeight - caughtFish.minWeight) + caughtFish.minWeight).toFixed(2);
  const length = Math.floor(Math.random() * (caughtFish.maxLength - caughtFish.minLength) + caughtFish.minLength);

  catchContent.innerHTML = `
    <div style="font-size:3rem">${caughtFish.emoji}</div>
    <h3>${caughtFish.name}</h3>
    <p>Vzácnost: ${caughtFish.rarity}</p>
    <p>Váha: ${weight} kg</p>
    <p>Délka: ${length} cm</p>
    <p>Hodnota: ${caughtFish.value} 💰</p>
    <p>${caughtFish.description}</p>
  `;
  catchCard.classList.remove('hidden');

  updateStats();
}

function updateStats() {
  triesSpan.textContent = tries;
  catchesSpan.textContent = catches;
  const rate = tries === 0 ? 0 : Math.round((catches / tries) * 100);
  successRateSpan.textContent = `${rate}%`;
}

closeCard.addEventListener('click', () => {
  catchCard.classList.add('hidden');
});

castButton.addEventListener('click', cast);
