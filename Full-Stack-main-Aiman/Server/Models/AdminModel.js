import mongoose from "mongoose";

const Adminschema = new mongoose.Schema(
    {
        name: {type: String, required: true},
        email: {type: String, required: true},
        password: {type: String},
        nameCorrected: {type: Boolean, default: false}
    },
    {
        versionKey: false
    }
)

const AdminModel = new mongoose.model("admintable", Adminschema, "admintable")

export default AdminModel;