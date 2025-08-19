import mongooes from "mongoose";
const userSchema = new mongooes.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin","agent"],
        default: "user",
    },
     timestamps: true 
});
export default mongooes.model("User", userSchema);