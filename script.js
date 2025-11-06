window.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById('nameInput');
  const greetBtn = document.getElementById('greetBtn');
  const colorBtn = document.getElementById('colorBtn');
  const timeBtn = document.getElementById('timeBtn');
  const output = document.getElementById('output');

  const secretRoom = document.getElementById('secretRoom');
  const terminal = document.getElementById('terminal');
  const secretInput = document.getElementById('secretInput');
  const exitSecret = document.getElementById('exitSecret');

  greetBtn.addEventListener('click', greetUser);
  colorBtn.addEventListener('click', changeBackground);
  timeBtn.addEventListener('click', showTime);
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') greetUser();
  });
  secretInput.addEventListener('keydown', handleSecretCommand);
  exitSecret.addEventListener('click', exitSecretRoom);

  function greetUser() {
    const name = nameInput.value.trim().toLowerCase();
    if (!name) {
      output.textContent = '⚠️ Please enter your name!';
      output.style.color = 'red';
      return;
    }

    if (name === 'akhil' || name === 'akhil balestri') {
      openSecretRoom();
    } else {
      output.textContent = `Hello, ${name[0].toUpperCase() + name.slice(1)} 👋 Welcome!`;
      output.style.color = '#333';
    }
  }

  function changeBackground() {
    const color = getRandomColor();
    document.body.style.backgroundColor = color;
    output.textContent = `🎨 Background: ${color}`;
  }

  function showTime() {
    output.textContent = `⏰ Time: ${new Date().toLocaleTimeString()}`;
  }

  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) color += letters[Math.floor(Math.random() * 16)];
    return color;
  }

  // SECRET ROOM FUNCTIONS
  function openSecretRoom() {
    secretRoom.style.display = 'block';
    document.body.style.backgroundColor = 'black';
    terminal.innerHTML = "<p>💻 Secret Room Activated... Welcome, Master!</p>";
    generateFloatingOrbs();
    addTerminalLine("Type 'help' to see available commands.");
  }

  function exitSecretRoom() {
    secretRoom.style.display = 'none';
    terminal.innerHTML = '';
    document.body.style.backgroundColor = '#f0f0f0';
    document.querySelectorAll('.floating').forEach(f => f.remove());
  }

  function addTerminalLine(text) {
    const line = document.createElement('p');
    line.textContent = text;
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
  }

  function handleSecretCommand(e) {
    if (e.key === 'Enter') {
      const command = secretInput.value.trim().toLowerCase();
      secretInput.value = '';
      runCommand(command);
    }
  }

  function runCommand(cmd) {
    switch (cmd) {
      case 'help':
        addTerminalLine("Available commands:");
        addTerminalLine("help, time, color, matrix, clear, rainbow, joke, fireworks, exit");
        break;
      case 'time':
        addTerminalLine("🕒 Current Time: " + new Date().toLocaleTimeString());
        break;
      case 'color':
        const color = getRandomColor();
        document.body.style.backgroundColor = color;
        addTerminalLine("🎨 Background changed to " + color);
        break;
      case 'matrix':
        startMatrix();
        break;
      case 'rainbow':
        rainbowEffect();
        break;
      case 'joke':
        tellJoke();
        break;
      case 'fireworks':
        fireworksEffect();
        break;
      case 'clear':
        terminal.innerHTML = '';
        break;
      case 'exit':
        exitSecretRoom();
        break;
      default:
        addTerminalLine(` Unknown command ❓: ${cmd}`);
    }
  }

  function generateFloatingOrbs() {
    for (let i = 0; i < 20; i++) {
      const orb = document.createElement('div');
      orb.classList.add('floating');
      orb.style.backgroundColor = getRandomColor();
      orb.style.width = orb.style.height = Math.random() * 50 + 20 + 'px';
      orb.style.left = Math.random() * 100 + 'vw';
      orb.style.top = Math.random() * 100 + 'vh';
      orb.style.animationDuration = 5 + Math.random() * 5 + 's';
      document.body.appendChild(orb);
    }
  }

  // Cool mini features
  function rainbowEffect() {
    let i = 0;
    const interval = setInterval(() => {
      document.body.style.backgroundColor = `hsl(${i}, 100%, 50%)`;
      i += 10;
      if (i > 360) i = 0;
    }, 100);
    setTimeout(() => clearInterval(interval), 5000);
    addTerminalLine("🌈 Rainbow mode activated for 5 seconds!");
  }

  function tellJoke() {
    const jokes = [
      "My crush said she likes guys who are mysterious. So I haven’t texted her back since May.",
      "You have something on your chin. No, the third one down.",
      "I’d explain it to you, but I left my crayons at home.",
      "If laziness were an Olympic sport, you’d come in fourth… so you don’t have to walk to the podium."
    ];
    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    addTerminalLine("😂 " + joke);
  }

  function startMatrix() {
    terminal.innerHTML = "<canvas id='matrixCanvas'></canvas>";
    const canvas = document.getElementById("matrixCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F0";
      ctx.font = fontSize + "px monospace";
      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    const interval = setInterval(draw, 35);
    setTimeout(() => {
      clearInterval(interval);
      canvas.remove();
      addTerminalLine("💾 Matrix mode ended.");
    }, 8000);
  }

  function fireworksEffect() {
    const count = 100;
    for (let i = 0; i < count; i++) {
      const fire = document.createElement('div');
      fire.classList.add('floating');
      fire.style.backgroundColor = getRandomColor();
      fire.style.width = fire.style.height = '5px';
      fire.style.left = Math.random() * 100 + 'vw';
      fire.style.top = Math.random() * 100 + 'vh';
      fire.style.animationDuration = Math.random() * 2 + 's';
      document.body.appendChild(fire);
      setTimeout(() => fire.remove(), 2000);
    }
    addTerminalLine("🎆 Fireworks launched!");
  }
// Initialize the live document from localStorage
const liveDoc = document.getElementById('liveDoc');
const STORAGE_KEY = 'userLiveDoc';

liveDoc.innerHTML = localStorage.getItem(STORAGE_KEY) || 'Start typing here...';

// Save content whenever user types
liveDoc.addEventListener('input', () => {
  localStorage.setItem(STORAGE_KEY, liveDoc.innerHTML);
});

// Execute toolbar commands
function execCmd(command) {
  if (command === 'createLink') {
    const url = prompt("Enter the link URL:");
    if (url) document.execCommand(command, false, url);
  } else {
    document.execCommand(command, false, null);
  }
}

function execCmdColor() {
  const color = document.getElementById('textColor').value;
  document.execCommand('foreColor', false, color);
}
});
