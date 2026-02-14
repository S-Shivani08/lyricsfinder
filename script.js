document.getElementById("lyricsForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const artist = document.getElementById("artist").value.trim();
  const song = document.getElementById("song").value.trim();
  const display = document.getElementById("lyricsDisplay");

  if (artist === "" || song === "") {
    display.innerText = "Please fill in both fields.";
    return;
  }

  display.innerText = "Fetching lyrics...";

  fetch(`https://api.lyrics.ovh/v1/${artist}/${song}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.lyrics) {
        display.innerText = data.lyrics;
      } else {
        display.innerText = "Lyrics not found. Please check the artist or song name.";
      }
    })
    .catch((error) => {
      console.error(error);
      display.innerText = "An error occurred. Try again later.";
    });
});
function signup() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  localStorage.setItem(email, password);
  alert("Signup successful!");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const storedPassword = localStorage.getItem(email);
  if (storedPassword === password) {
    alert("Login successful!");
    localStorage.setItem("loggedIn", "true");
    window.location.href = "lyrics.html";
  } else {
    alert("Invalid email or password");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  alert("Logged out successfully.");
  window.location.href = "index.html";
}
// Theme Toggle
const toggle = document.getElementById("themeToggle");
if (toggle) {
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "light") {
    document.body.classList.add("light");
    toggle.src = "https://static.vecteezy.com/system/resources/previews/009/304/897/original/sun-icon-set-clipart-design-illustration-free-png.png";
  }

  toggle.onclick = () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    toggle.src = isLight ? "https://static.vecteezy.com/system/resources/previews/009/304/897/original/sun-icon-set-clipart-design-illustration-free-png.png" : "https://www.goodfreephotos.com/albums/vector-images/yellow-crescent-half-moon-vector-clipart.png";
    localStorage.setItem("theme", isLight ? "light" : "dark");
  };
}
