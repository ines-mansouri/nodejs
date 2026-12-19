const express = require('express')

const app = express()
const port = process.env.PORT || 3000
const host = '0.0.0.0'

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

if (require.main === module) {
  app.listen(port, host, () => {
    console.log(`Example app listening on port ${port}`)
  })
}

module.exports = app
