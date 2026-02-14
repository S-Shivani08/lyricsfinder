const form = document.getElementById("lyricsForm");
const output = document.getElementById("lyricsDisplay");
const historyList = document.getElementById("searchHistory");

function saveToHistory(artist, song) {
  let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
  const entry = `${artist} - ${song}`;
  history.unshift(entry);
  if (history.length > 5) history.pop();
  localStorage.setItem("searchHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("searchHistory")) || [];
  historyList.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const artist = document.getElementById("artist").value;
  const song = document.getElementById("song").value;

  output.innerHTML = "Loading...";
  saveToHistory(artist, song);

  fetch(`https://api.lyrics.ovh/v1/${artist}/${song}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.lyrics) {
        output.innerHTML = `<h3>Lyrics:</h3><pre>${data.lyrics}</pre>`;

        fetch(`https://api.deezer.com/search?q=${artist} ${song}`)
          .then(r => r.json())
          .then(albumData => {
            if (albumData.data && albumData.data.length > 0) {
              const img = albumData.data[0].album.cover_medium;
              output.innerHTML = `<img src="${img}" alt="Album Cover" style="width:150px;border-radius:10px;" /><br/>` + output.innerHTML;
            }
          });
      } else {
        output.innerText = "Lyrics not found!";
      }
    })
    .catch(() => {
      output.innerText = "Error fetching lyrics.";
    });
});

renderHistory(); // Load existing history on page load
