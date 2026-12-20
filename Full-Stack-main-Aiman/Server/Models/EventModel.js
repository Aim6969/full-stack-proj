import mongoose from "mongoose";

const Eventchema = new mongoose.Schema(
    {
        Title: {type: String, required: true},
        Descrption: {type: String},
        Category: {type: String},
        OwnerEmail: {type: String, required: true},
        Location: {type: String},
        lat: {type: Number},
        lng: {type: Number},        
        Date: {type: String},
        NumberOfSets: {type: Number, default: 0},
        attendees: {type: [String], default: []},
        TimeStart: {type: String},
        TimeEnd: {type: String},
        EventPic: {type: String},

        // Event status
        State: {type: String, default: "Draft"},
        reminderSent: {type: [String],default: []},

        // Event creation date
        createdAt: {type: Date, default: Date.now}
    },
    {
        versionKey: false
    }
)

const EventModel = new mongoose.model("Eventtable", Eventchema, "Eventtable")

export default EventModel;