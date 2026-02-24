import express from 'express'

const app=express()


app.get('/',(req,res)=>{
    res.send('hola mundo')
})
app.listen(3100)
console.log("server on port 3100")