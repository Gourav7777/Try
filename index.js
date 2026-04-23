
const express = require('express')
const cors = require('cors')
const dbConnection = require('./db')
const app = express()
const port = 8080

const restaurantRoutes = require("./Routes/restaurant.routes")
const userRoute = require("./Routes/user.route")
dbConnection()

app.use(cors())
app.use(express.json())
app.use('/restaurants', restaurantRoutes)
app.use('/users', userRoute)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})