const express = require('express')
const app = express()
const compression = require('compression')
const letterController = require('./lib/controllers/letter')

// Set up Mustache as the view engine
app.engine('mustache', require('./lib/mustache'))
app.set('views', './views')
app.set('view engine', 'mustache')
app.set('layout', 'layout')

app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.locals.postbox_url = process.env.POSTBOX_URL || 'http://localhost:9000'
app.locals.roca_url = process.env.ROCA_URL || 'http://localhost:9400'

app.use(require('./lib/render_without_layout'))

app.use(compression())

// Mount the assets
app.use('/assets', express.static('public'))

app.get('/', letterController.index)
app.get('/template', letterController.getTemplates)
app.get('/recipients', letterController.getRecipients)
app.post('/send', letterController.send)

module.exports = app

// Only run the application if it was invoked directly (e.g. not required by a test)
if (module.parent === null) {
  app.listen(process.env.PORT || 9100, () => {
    console.log('Listening on port 9100!')
  })
}
