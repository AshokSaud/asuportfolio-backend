import { Sequelize } from "sequelize-typescript";
import envConfig from "../config/envConfig";


if (!envConfig.connection_string) {
  throw new Error("CONNECTION_STRING is missing");
}


const sequelize = new Sequelize(envConfig.connection_string as string,{
  models : [__dirname + '/model/*.ts']
});


try{
  sequelize.authenticate()
  .then(()=>{
    console.log("Database connected successfully.");
  })
 .catch((error)=>{
    console.error("Unable to connect to the database:", error);
  });
} catch(error){
  console.error("Database connection error:", error);
}

sequelize.sync({force : false, alter: false}).then(()=>{ //force:false --> Won't drop & recreate tables...force true garyo vaney database ko sabai data janxa so migrate garna alter->true garney, alter:false-->Won't modify existing columns
    console.log("synced !!")
})