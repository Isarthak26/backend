
require('dotenv').config()
console.log(process.env) // remove this after you've confirmed it is working
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('sarthak.com')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
app.get('/login' , (req,res) =>{
    res.send('<h1> please login at sarthak</h1>')
})


app.get('/youtube' , (req,res) =>{
    res.send("<h2> sarthak</h2>")
})