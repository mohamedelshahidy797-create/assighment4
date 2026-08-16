const mySql2 = require("mysql2/promise")
let db = mySql2.createPool   ({
    host : "127.0.0.1",
            port:"3306" , 
            user :"root",
            password :"",
            database :"retail store",
            waitForConnections :  true , 
            queueLimit : 0 , 
            connectionLimit : 4 ,
})
async function bootstrapDB(app , port = 3000) {

try {
    const [data , fields] = await db.query(`SELECT 1+1 AS RESULT`) 
    console.log("db is connected❤️");
    
    
    
} catch (error) {
    console.log("db isn't connected");
    
}
    
}
module.exports = {db , bootstrapDB}