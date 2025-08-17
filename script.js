// Reveal card
document.getElementById("revealBtn").addEventListener("click", function () {
  const card = document.getElementById("card");
  card.classList.remove("hidden");
  card.classList.add("revealed");
  this.style.display = "none";
});

// Balloon colors
const balloonColors = ['#FFB6C1', '#FFD700', '#87CEFA', '#98FB98', '#FF69B4', '#FFA07A'];

for (let i = 0; i < 10; i++) {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = Math.random() * 90 + 'vw';
  balloon.style.backgroundColor = balloonColors[Math.floor(Math.random() * balloonColors.length)];
  balloon.style.animationDuration = 8 + Math.random() * 5 + 's';
  document.body.appendChild(balloon);
}

// Streamers
const streamerColors = ['#FFD700', '#ADFF2F', '#FF69B4', '#00CED1', '#FF6347'];

for (let i = 0; i < 10; i++) {
  const streamer = document.createElement('div');
  streamer.classList.add('streamer');
  streamer.style.left = Math.random() * 100 + 'vw';
  streamer.style.animationDuration = 5 + Math.random() * 5 + 's';
  streamer.style.backgroundColor = streamerColors[Math.floor(Math.random() * streamerColors.length)];
  document.body.appendChild(streamer);
}
