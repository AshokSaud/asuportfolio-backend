import {config} from 'dotenv'
config()

const envConfig = {
    port : process.env.PORT,
    connection_string : process.env.CONNECTION_STRING,
    portfolio_id : process.env.PROFILE_ID
}

export default envConfig