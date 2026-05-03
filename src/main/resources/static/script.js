const input = document.getElementById('playlistInput');
const button = document.getElementById('loadBtn');
const songList = document.getElementById('songList');

// YouTube Playlistini Getir
button.addEventListener('click', async () => {
    const url = input.value.trim();
    if (!url) return alert("Lütfen bir link girin!");

    const res = await fetch(`/api/youtube/list?url=${encodeURIComponent(url)}`);
    const songs = await res.json();
    
    songList.innerHTML = "";
    songs.forEach(song => {
        const li = document.createElement("li");
        li.textContent = song.title;
        songList.appendChild(li);
    });
});

document.getElementById('spotifyLoginBtn').onclick = () => {
    window.location.href = "/api/spotify/login";
};