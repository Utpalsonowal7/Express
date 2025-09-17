require('dotenv').config()
const express = require('express')
const app = express()
// const port = 3000

const User = {
     name: "Utpal Sonowal",
     age: "999+",

     
}

app.get('/', (req, res) => {
     res.send('Hello World!')
})

app.get('/userInfo', (req, res) => {
     res.json(User)
})

app.listen(process.env.PORT, () => {
     console.log(`Example app listening on port ${process.env.PORT}`)
})
