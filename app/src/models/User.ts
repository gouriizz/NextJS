import mongoose, {Schema, Documents}from "mongoose";


export interface Message extends Documents{
    content: string;
    createdAt: Date
}

const MessageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})


export interface User extends Documents{
    Username: string;
    email: string;
    password: string;
    verifyingCpde: string;
    verifyingCodeExpiry: Date;
    isVerified: booloean;
    isAcceptngMessage: boolean;
    messages: Message[]
}


const UserSchema: Schema<User> = new Schema({
    username: {
        type: String,
        trim: true,
        unique: true
        required: [true, "Username is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/.+\@.+\..+/, 'please use a valid email address']
    },
    password: {
        type: String,
        required: [true, "Password is requiredd"],
    },
    verifyCode: {
        type: String,
        required: [true, "Verify Code is requiredd"],
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "Verify Code Expriey is requiredd"],
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isAcceptingMessage: {
        type: Boolean,
        default: false,
    },
    messages: [MessageSchema]
})

const UserModel = (mongoose.models.User as mongoose. Model<User>) || mongoose.model<User>("User", UserSchema)

export default UserModel;