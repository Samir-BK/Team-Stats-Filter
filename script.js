const footballTeam = {
  team: "Barcelona",
  year: 2010,
  headCoach: "Pep Guardiola",
  players: [
    { name: "Rubén Miño", position: "goalkeeper", isCaptain: false },
    { name: "Piqué", position: "defender", isCaptain: false },
    { name: "Xavi", position: "midfielder", isCaptain: false },
    { name: "lionel Messi", position: "forward", isCaptain: false },
    { name: "Zlatan Ibrahimović", position: "forward", isCaptain: false },
    { name: "Iniesta", position: "midfielder", isCaptain: false },
    { name: "Rafael Márquez", position: "defender", isCaptain: false },
    { name: "Puyol", position: "defender", isCaptain: true },
    { name: "Jonathan Dos Santos", position: "midfielder", isCaptain: false },
    { name: "Jeffrén", position: "forward", isCaptain: false },
    { name: "Gai Assulin", position: "forward", isCaptain: false },
  ],
};

const team = document.querySelector("#team");
const year = document.querySelector("#year");
const headCoach = document.querySelector("#head-coach");

team.textContent = footballTeam.team;
year.textContent = footballTeam.year;
headCoach.textContent = footballTeam.headCoach;

const playersDropDown = document.querySelector("#players");
const playerCards = document.querySelector("#player-cards");

playersDropDown.addEventListener("change", (e) => {
  const selectedValue = e.target.value;
  let html = "";
  if (selectedValue === "all") {
    footballTeam.players.forEach((player) => {
      html += `<div class="player-card">
        <h2>${player.name}  ${player.isCaptain ? "(Captain)" : ""}</h2>
        <p>Position: ${player.position}</p>
        </div>`;
    });
  }
  if (selectedValue === "forward") {
    footballTeam.players.forEach((player) => {
      if (player.position === "forward") {
        html += `<div class="player-card">
        <h2>${player.name} ${player.isCaptain ? "(Captain)" : ""}</h2>
        <p>Position: ${player.position}</p>
        </div>`;
      }
    });
  }
  if (selectedValue === "midfielder") {
    footballTeam.players.forEach((player) => {
      if (player.position === "midfielder") {
        html += `<div class="player-card">
        <h2>${player.name} ${player.isCaptain ? "(Captain)" : ""}</h2>
        <p>Position: ${player.position}</p>
        </div>`;
      }
    });
  }
  if (selectedValue === "defender") {
    footballTeam.players.forEach((player) => {
      if (player.position === "defender") {
        html += `<div class="player-card">
        <h2>${player.name} ${player.isCaptain ? "(Captain)" : ""}</h2>
        <p>Position: ${player.position}</p>
        </div>`;
      }
    });
  }
  if (selectedValue === "goalkeeper") {
    footballTeam.players.forEach((player) => {
      if (player.position === "goalkeeper") {
        html += `<div class="player-card">
        <h2>${player.name} ${player.isCaptain ? "(Captain)" : ""}</h2>
        <p>Position: ${player.position}</p>
        </div>`;
      }
    });
  }
  playerCards.innerHTML = html;
});
