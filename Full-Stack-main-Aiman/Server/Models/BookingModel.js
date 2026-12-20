import mongoose from "mongoose";

const Bookingschema = new mongoose.Schema(
    {
        Bookid: {type: Number, required: true},
        Title: {type: String, required: true},
        Location: {type: String, required: true},
        Date: {type: String, required: true},
        Time: {type: Number}
    },
    {
        versionKey: false
    }
)

const BookingModel = new mongoose.model("bookingtable", Bookingschema, "bookingtable")

export default BookingModel;