import { model, Schema } from "mongoose";

const userSchema = new Schema({
    name : {
        type : String,
        required : true,
        minlength : 3,
        maxlength : 30,
        unique : true,
        trim : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true
    },
    age : {
        type : Number,
        required : true,
    },
    password : {
        type : String,
        required : true,
        minlength : 6
    },
    role : {
        type : String,
        enum : ['user', 'admin'],
        required : true,
        trim : true,
        lowercase : true
    },
    status : {
        type : String,
        enum : ['active', 'inactive'],
        default : 'active',
        trim : true,
        lowercase : true
    }
},  
    {
        timestamps : true
    }
)

export default model('User', userSchema); 