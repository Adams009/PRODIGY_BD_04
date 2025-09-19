import dotenv from 'dotenv';
dotenv.config();

const ENV = {
    MONGODB_URI: String(process.env.MONGODB_URI),
    PORT: Number(process.env.PORT),
    JWT : String(process.env.JWT),
    NODE_ENV: String(process.env.NODE_ENV),
}



export default ENV;