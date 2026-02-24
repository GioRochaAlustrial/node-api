import express from 'express'
import pg from 'pg'
import {config} from 'dotenv'

config()
const app=express()

const pool=new pg.Pool({
    connectionString:process.env.DATABASE_URL,
    // ssl:true
})
app.get('/',(req,res)=>{
    res.send('hola mundo')
})

app.get('/ping',async(req,res)=>{
    const result= await pool.query('select now()')
    return res.json(result.rows[0])
})
app.listen(3100)
console.log("server on port 3100")