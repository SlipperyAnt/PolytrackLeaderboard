if (document.getElementById('map-list')) {
    fetch('/maps')
    .then(res => res.json())
    .then(maps => {
        const list = document.getElementById('map-list')
        maps.forEach(map => {
            const li = document.createElement('li')
            const link = document.createElement('a')
            link.href = `map.html?map=${map.mapId}`
            link.textContent = map.name
            li.appendChild(link)
            list.appendChild(li)
        })
    })
}

// ----- MAP PAGE -----
if (document.getElementById('map-title')) {
    const params = new URLSearchParams(window.location.search)
    const mapId = params.get('map')

    // Load map name
    fetch('/maps')
    .then(res => res.json())
    .then(maps => {
        const map = maps.find(m => m.mapId === mapId)
        document.getElementById('map-title').textContent = map ? map.name : 'Unknown Map'
    })

    const leaderboardEl = document.getElementById('leaderboard')

    function loadLeaderboard() {
        fetch(`/leaderboard/${mapId}`)
        .then(res => res.json())
        .then(data => {
            leaderboardEl.innerHTML = ''
            data.leaderboard.forEach(entry => {
                const li = document.createElement('li')
                li.textContent = `${entry.name} - ${entry.time}s`
                leaderboardEl.appendChild(li)
            })
        })
    }

    loadLeaderboard()

    const form = document.getElementById('submit-form')
    form.addEventListener('submit', e => {
        e.preventDefault()
        const name = document.getElementById('name').value
        const time = parseFloat(document.getElementById('time').value)

        fetch(`/leaderboard/${mapId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, time })
        })
        .then(res => res.json())
        .then(() => {
            form.reset()
            loadLeaderboard()
        })
    })
}

document.addEventListener('keydown', (e) =>{
    if(e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c') {
        if(document.getElementById('map-list')) {
            const 
        } else if(document.getElementById('map-title')) {

        }
    }
})