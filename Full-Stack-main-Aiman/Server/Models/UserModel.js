import mongoose from "mongoose"

const UserSchema = new mongoose.Schema(
    {
        fullname: {type: String, required: true},
        email: {type: String, required: true},
        password: {type: String, required: true},
        PhoneNumber: {type: Number},
        ProfilePic: {type: String,default:"https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png"},

        // Password reset
        resetToken: {type: String},
        resetTokenExpiry: {type: Date},

        // Notification preferences
        bookingUpdates: {type: Boolean, default: true},
        eventReminders: {type: Boolean, default: false},

        // Account creation date
        createdAt: {type: Date, default: Date.now},
    },
    {
        versionKey: false
    }
)

const UserModel = new mongoose.model("Usertable", UserSchema, "Usertable")

export default UserModel;