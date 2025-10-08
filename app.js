const express = require("express")
const app = express()
const cors = require('cors')
const path = require('path')
const route = require('./route/store.js')
const sequelize = require('./util/db.js')
const port = 1000

app.use(express.json())
app.use(express.static('./public'))
app.use(cors())
app.use("/",route)
app.use((req,res)=>{
    res.status(404).send('<html><body><h1>Page Not Found...</h1></body></html>')
})

sequelize.sync({alert : true}).then(()=>{
    app.listen(port,()=>{
    console.log(`Listening at http://localhost:${port}`)
})}).catch(e=>{console.log(e)})