const express = require('express')
const path = require('path')
const fs = require('fs')

const app = express()
const PORT = process.env.PORT || 4000 

app.use(express.json())
app.use(express.static(path.join(__dirname, 'src')))

// Get list of maps
app.get('/maps', (req, res) => {
  const mapsPath = path.join(__dirname, 'data', 'maps.json')
  const maps = JSON.parse(fs.readFileSync(mapsPath))
  res.json(maps)
})

// Get leaderboard for a specific map
app.get(`/leaderboard/:mapId`, (req, res) => {
  const mapId = req.params.mapId
  const filePath = path.join(__dirname, `leaderboards`, `${mapId}.json`)

  console.log(mapId)

  if (!fs.existsSync(filePath)) {
    const newData = { mapId, leaderboard: [] }
    fs.writeFileSync(filePath, JSON.stringify(newData, null, 2))
    console.log(`Created new leaderboard for ${mapId}`)
  }

  const data = JSON.parse(fs.readFileSync(filePath))
  res.json(data)
})

// Submit a new leaderboard time
app.post(`/leaderboard/:mapId`, (req, res) => {
  const mapId = req.params.mapId
  const { name, time } = req.body

  const filePath = path.join(__dirname, 'leaderboards', `${mapId}.json`)

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify({ mapId, leaderboard: [] }, null, 2))
  }

  const data = JSON.parse(fs.readFileSync(filePath))
  data.leaderboard.push({ name, time })
  data.leaderboard.sort((a, b) => a.time - b.time)

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
  res.json({ success: true, leaderboard: data.leaderboard })
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
