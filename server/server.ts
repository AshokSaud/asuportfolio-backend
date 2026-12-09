import dotenv from 'dotenv';
import envConfig from './src/config/envConfig';
import app from './src/app'
dotenv.config();

function startServer(){
    const port = envConfig.port || 3000
    app.listen(port,()=>{
        console.log(`server has started at port[${port}]`)
    })
}

startServer()