import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import dotenv from "dotenv/config";
import bcrypt from "bcrypt";
import AdminModel from "./Models/AdminModel.js";
import UserModel from "./Models/UserModel.js";
import EventModel from "./Models/EventModel.js";
import BookingModel from "./Models/BookingModel.js";
import nodemailer from "nodemailer";
import crypto from "crypto";


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


const app = new express();
// Allowed browser origins: CLIENT_URL (comma-separated list allowed) + extras below.
const clean = (u) => u.trim().replace(/\/+$/, "").replace(/^["']|["']$/g, "");
const allowedOrigins = [
  ...(process.env.CLIENT_URL || "").split(","),
  ...(process.env.ALLOWED_ORIGINS || "").split(","),
  "https://full-stack-clint1.onrender.com",
  "http://localhost:5173",
]
  .map(clean)
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      // no Origin header = server-to-server / curl; otherwise must be in the list
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
  }),
);
app.use(express.json());


//mongodb+srv://user:<db_password>@cluster0.loedaoe.mongodb.net/


// =====================================================
//                       User model
// =====================================================

//1)show users

app.get("/showusers", async (req, res) => {
  try {
    const myResult = await UserModel.find();
    res.send(myResult);
  } catch (err) {
    console.log(err);
  }
});

//2) add user
app.post("/adduser", async (req, res) => {
  try {
    const myResult = await UserModel.findOne({ email: req.body.email });

    if (myResult) {
      res.send({message:"User already Exist!"});
    } else {
      const encryptedPassword = await bcrypt.hash(req.body.password, 10);

      const newUser = {
        email: req.body.email,
        password: encryptedPassword,
        fullname: req.body.fullname,
        PhoneNumber: req.body.phonenumber,
      };

      await UserModel.create(newUser);
      res.send({message:"New user added!.."});
    }
  } catch (err) {
    console.log(err);
    res.send({message:"Registration Failed!"});
  }
});

// 3) User Login (user and admin)
app.post("/login", async (req, res) => {
  try {
    //check admin
    const myResult = await AdminModel.findOne({ email: req.body.email });
    if (myResult) {
      //for admin verfiy
      const checkpassword = await bcrypt.compare(
        req.body.password,
        myResult.password,
      );
      if (checkpassword) {
        //for admin
        if (myResult.email.toLowerCase() === "16s21178@utas.edu.om" && !myResult.nameCorrected) {
          myResult.name = "Aiman AL_Bulushi";
          myResult.nameCorrected = true;
          await myResult.save();
        }
        res.send({currentUser: { _id: myResult._id, name: myResult.name, email: myResult.email, role: "admin" },message:"admin Login success"});
      } else {
        res.send({message:"admin login Failed!."});

      }
    } else {
      const userResult = await UserModel.findOne({ email: req.body.email });
      if (userResult) {
        //for User verfiy
        const checkpassword = await bcrypt.compare(req.body.password, userResult.password);
        if (checkpassword) {
          //for user
          res.send({currentUser: userResult, message:"user Login success"});
        } else {
          res.send({message:"user login Failed!."});
        }
      } else {
        // for no found user and admin
        res.send({message:"Invaild User!."});

      }
    }
  } catch (err) {
    console.log(err);
  }
});

// 3) Update userdata
app.put("/userupdate/:email",async(req,res)=>{
  try{
    const user = await UserModel.findOne({email:req.params.email})
    if(user){
      
    }
  }catch(err){ 
  console.log(err)
}
})


// Update User Profile
app.put("/updateprofile", async (req, res) => {
  try {
    // Find and update user information
    if (req.body.role === "admin") {
      const admin = await AdminModel.findOne({ _id: req.body._id });
      if (!admin || !req.body.password || !(await bcrypt.compare(req.body.password, admin.password))) {
        return res.send({ message: "Invalid admin password!" });
      }
      admin.name = req.body.fullname;
      await admin.save();
      return res.send({
        currentUser: { _id: admin._id, name: admin.name, email: admin.email, role: "admin" },
        message: "Profile Updated Successfully!",
      });
    }
    const myResult = await UserModel.findOneAndUpdate(
      { _id: req.body._id },
      {
        fullname: req.body.fullname,
        PhoneNumber: req.body.phonenumber,
      },
      { new: true, runValidators: true },
    );

    if (myResult) {
      // Return updated user information
      res.send({
        currentUser: {
          _id: myResult._id,
          fullname: myResult.fullname,
          email: myResult.email,
          PhoneNumber: myResult.PhoneNumber,
          ProfilePic: myResult.ProfilePic,
          bookingUpdates: myResult.bookingUpdates,
          eventReminders: myResult.eventReminders,
          createdAt: myResult.createdAt,
        },
        message: "Profile Updated Successfully!",
      });
    } else {
      res.send({ message: "User Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Profile Update Failed!" });
  }
});

//update profile picture
// Update Profile Photo
app.put("/updatephoto", async (req, res) => {
  try {
    // Update user profile photo
    const myResult = await UserModel.findOneAndUpdate(
      { _id: req.body._id },
      { ProfilePic: req.body.ProfilePic },
      { new: true },
    );

    if (myResult) {
      res.send({
        ProfilePic: myResult.ProfilePic,
        message: "Profile Photo Updated Successfully!",
      });
    } else {
      res.send({ message: "User Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Profile Photo Update Failed!" });
  }
});


// =====================================================
//                       User Admin
// =====================================================

//1)add admin
app.post("/addadmin",async(req,res)=>{
  try{
    const myresult = await AdminModel.findOne({email:req.body.email})
    if(myresult){
      res.send("admin exixt")
    }else{
      const encryptedPassword = await bcrypt.hash(req.body.password,10)
      const newadmin = {
        email: req.body.email,
        password: encryptedPassword,
        name: req.body.name
      }
      await AdminModel.create(newadmin)
      res.send("New Admin added!")
    }
  }catch(err){
    console.log(err)
  }
})

//2) show admins
app.get("/showadmin",async(req,res)=>{
  try{
    const myResult= await AdminModel.find()
    res.send(myResult)
  }catch(err){
    console.log(err)
  }
})



// Get all events for admin
app.get("/getallevents", async (req, res) => {
  try {
    const myResult = await EventModel.find();

    res.send({
      events: myResult,
      message: "Events Found!",
    });
  } catch (err) {
    console.log(err);

    res.send({
      message: "Failed to Get Events!",
    });
  }
});


// Approve event
app.put("/approveevent", async (req, res) => {
  try {
    const myResult = await EventModel.findOneAndUpdate(
      {
        _id: req.body._id,
        State: "Pending",
      },
      {
        State: "Approved",
      },
      { new: true }
    );

    if (myResult) {
      res.send({
        event: myResult,
        message: "Event Approved Successfully!",
      });

      // Send event approval email
      await sendNotification(
        myResult.OwnerEmail,
        "EventHub - Event Approved",
        `Hello,

Congratulations! Your event has been approved by the admin.

Event: ${myResult.Title}
Date: ${myResult.Date}
Time: ${myResult.TimeStart}
Location: ${myResult.Location}

Your event is now published and available for booking.

Thank you for using EventHub.`
      );
    } else {
      res.send({ message: "Pending Event Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Event Approval Failed!" });
  }
});



// Reject event
app.put("/rejectevent", async (req, res) => {
  try {
    const myResult = await EventModel.findOneAndUpdate(
      {
        _id: req.body._id,
        State: "Pending",
      },
      {
        State: "Rejected",
      },
      { new: true }
    );

    if (myResult) {
      res.send({
        event: myResult,
        message: "Event Rejected Successfully!",
      });

      // Send event rejection email
      await sendNotification(
        myResult.OwnerEmail,
        "EventHub - Event Rejected",
        `Hello,

We are sorry to inform you that your event has been rejected by the admin.

Event: ${myResult.Title}
Date: ${myResult.Date}
Time: ${myResult.TimeStart}
Location: ${myResult.Location}

Your event will not be published on EventHub.

Thank you for using EventHub.`
      );
    } else {
      res.send({ message: "Pending Event Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Event Rejection Failed!" });
  }
});


// Get user statistics
app.get("/getuserstats", async (req, res) => {
  try {
    const myResult = await UserModel.find(
      {},
      { createdAt: 1, _id: 0 }
    );

    res.send({
      users: myResult,
      message: "User Statistics Found!",
    });
  } catch (err) {
    console.log(err);
    res.send({
      message: "Failed to Get User Statistics!",
    });
  }
});



// =====================================================
//                       Event Admin
// =====================================================

//1) show events

app.get("/showevents", async (req, res) => {
  try {
    const myResult = await EventModel.find(); 
    res.send(myResult);
  } catch (err) {
    console.log(err);
  }
})

// Add Event
app.post("/addevent", async (req, res) => {
  try {
    const myResult = await EventModel.create(req.body);
    res.send({
      event: myResult,
      message: "New Event added!"
    });
  } catch (err) {
    console.log(err);
    res.send({message: "Event Creation Failed!"});
  }
});

// Update Event
app.put("/updateevent", async (req, res) => {
  try {
    const myResult = await EventModel.findOneAndUpdate(
      {
        _id: req.body._id,
        OwnerEmail: req.body.OwnerEmail,
        State: "Draft",
      },
      {
        Title: req.body.Title,
        Descrption: req.body.Descrption,
        Category: req.body.Category,
        Location: req.body.Location,
        lat: req.body.lat,
        lng: req.body.lng,
        Date: req.body.Date,
        NumberOfSets: req.body.NumberOfSets,
        TimeStart: req.body.TimeStart,
        TimeEnd: req.body.TimeEnd,
        EventPic: req.body.EventPic,
        State: req.body.State == "Pending" ? "Pending" : "Draft",
      },
      { new: true },
    );

    if (myResult) {
      res.send({
        event: myResult,
        message: "Event Updated Successfully!",
      });
    } else {
      res.send({ message: "Draft Event Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Event Update Failed!" });
  }
});

// Get My Events
app.get("/getmyevents/:email", async (req, res) => {
  try {
    const myResult = await EventModel.find({
      OwnerEmail: req.params.email,
    });

    res.send({
      events: myResult,
      message: "Events Found!",
    });
  } catch (err) {
    console.log(err);
    res.send({ message: "Failed to Get Events!" });
  }
});


// Cancel event
app.put("/cancelevent", async (req, res) => {
  try {
    const myResult = await EventModel.findOneAndUpdate(
      {
        _id: req.body._id,
        OwnerEmail: req.body.OwnerEmail,
        State: { $in: ["Pending", "Approved"] },
      },
      {
        State: "Cancelled",
      },
      { new: true }
    );

    if (myResult) {
      res.send({
        event: myResult,
        message: "Event Cancelled Successfully!",
      });

      // Get registered users
      try {
        const users = await UserModel.find({
          email: { $in: myResult.attendees },
          bookingUpdates: true,
        });

        // Send cancellation email to attendees
        for (const user of users) {
          await sendNotification(
            user.email,
            "EventHub - Event Cancellation",
            `Hello ${user.fullname},

We are sorry to inform you that the following event has been cancelled by the organizer.

Event: ${myResult.Title}
Date: ${myResult.Date}
Time: ${myResult.TimeStart}
Location: ${myResult.Location}

Your ticket is no longer valid.

We apologize for any inconvenience.

Thank you for using EventHub.`
          );
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      res.send({ message: "Event Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Event Cancel Failed!" });
  }
});


// Delete Event
app.delete("/deleteevent/:id", async (req, res) => {
  try {
    const myResult = await EventModel.findOneAndDelete({
      _id: req.params.id,
      OwnerEmail: req.body.OwnerEmail,
      State: "Draft",
      attendees: { $size: 0 },
    });

    if (myResult) {
      res.send({
        event: myResult,
        message: "Event Deleted Successfully!",
      });
    } else {
      res.send({ message: "Event Cannot Be Deleted!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Event Delete Failed!" });
  }
});

// Get Approved Events
app.get("/getevents", async (req, res) => {
  try {
    const myResult = await EventModel.find({
      State: "Approved",
    });

    res.send({
      events: myResult,
      message: "Events Found!",
    });
  } catch (err) {
    console.log(err);
    res.send({ message: "Failed to Get Events!" });
  }
});

// Get Event Details
app.get("/getevent/:id", async (req, res) => {
  try {
    const myResult = await EventModel.findOne({
      _id: req.params.id,
      State: "Approved",
    });

    if (myResult) {
      res.send({
        event: myResult,
        message: "Event Found!",
      });
    } else {
      res.send({ message: "Event Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Failed to Get Event!" });
  }
});

// =====================================================
//                       Forget Password
// =====================================================
// Forget Password
app.post("/forgetpassword", async (req, res) => {
  try {
    const myResult = await UserModel.findOne({
      email: req.body.email
    });

    if (myResult) {
      const token = crypto.randomBytes(32).toString("hex"); // secure random token

      const hashedToken = crypto 
        .createHash("sha256")
        .update(token)
        .digest("hex");

      await UserModel.findOneAndUpdate(
        { email: req.body.email },
        {
          resetToken: hashedToken,
          resetTokenExpiry: new Date(Date.now() + 15 * 60 * 1000) // 15 minutes from now
        }
      );

      const resetLink =
        (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/+$/, "") + "/updatepass/" + token; // create reset link

      await transporter.sendMail({ // send email
        from: process.env.EMAIL_USER,
        to: myResult.email,
        subject: "EventHub - Reset Password",
        html: `
          <h2>Reset Your Password</h2>

          <p>Hello ${myResult.fullname},</p>

          <p>Click the link below to reset your password:</p>

          <a href="${resetLink}">Reset Password</a>

          <p>This link will expire after 15 minutes.</p>

          <p>If you did not request a password reset,
          please ignore this email.</p>

          <p>EventHub Team</p>
        `
      });
    }

    res.send({message:"If the email exists, a reset link will be sent!"});

  } catch (err) {
    console.log(err);
    res.send({message:"Password Reset Request Failed!"});
  }
});

//reset password
app.post("/resetpassword", async (req, res) => {
  try {
    if (
      typeof req.body.token == "string" &&
      typeof req.body.password == "string" &&
      req.body.password.length >= 6
    ) {
      const hashedToken = crypto
        .createHash("sha256")
        .update(req.body.token)
        .digest("hex");

      const encryptedPassword = await bcrypt.hash(
        req.body.password, 10
      );

      const myResult = await UserModel.findOneAndUpdate(
        {
          resetToken: hashedToken,
          resetTokenExpiry: { $gt: new Date() }
        },
        {
          $set: { password: encryptedPassword },
          $unset: { resetToken: "", resetTokenExpiry: "" }
        }
      );

      if (myResult) {
        res.send({message:"Password Updated Successfully!"});
      } else {
        res.send({message:"Invalid or Expired Token!"});
      }
    } else {
      res.send({message:"Invalid token or password!"});
    }
  } catch (err) {
    console.log(err);
    res.send({message:"Password Reset Failed!"});
  }
});






// =====================================================
//            update notification preferences
// =====================================================

app.put("/updatenotifications", async (req, res) => {
  try {
    // Update user preferences
    const myResult = await UserModel.findOneAndUpdate(
      { _id: req.body._id },
      {
        bookingUpdates: req.body.bookingUpdates,
        eventReminders: req.body.eventReminders,
      },
      { new: true },
    );

    if (myResult) {
      res.send({
        bookingUpdates: myResult.bookingUpdates,
        eventReminders: myResult.eventReminders,
        message: "Notifications Updated Successfully!",
      });
    } else {
      res.send({ message: "User Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Notifications Update Failed!" });
  }
});


// Send email notification
const sendNotification = async (email, subject, message) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: subject,
      text: message,
    });

    return true;
  } catch (err) {
    console.log("Email Notification Failed:", err);
    return false;
  }
};


let reminderRunning = false;

// Send event reminders
const sendEventReminders = async () => {
  if (reminderRunning) {
    return;
  }

  reminderRunning = true;

  try {
    const events = await EventModel.find({
      State: "Approved",
    });

    const now = new Date();

    for (const event of events) {
      const eventDate = new Date(
        event.Date + "T" + event.TimeStart + "+04:00"
      );

      const hoursLeft =
        (eventDate - now) / (1000 * 60 * 60);

      // Check events starting within 24 hours
      if (hoursLeft > 0 && hoursLeft <= 24) {
        const users = await UserModel.find({
          email: { $in: event.attendees },
          eventReminders: true,
        });

        for (const user of users) {
          // Prevent duplicate reminders
          if (!event.reminderSent.includes(user.email)) {
            const sent = await sendNotification(
              user.email,
              "EventHub - Event Reminder",
              `Hello ${user.fullname},

This is a reminder about your upcoming event.

Event: ${event.Title}
Date: ${event.Date}
Time: ${event.TimeStart}
Location: ${event.Location}

Please arrive 15 minutes before the event.

We look forward to seeing you!

Thank you for using EventHub.`
            );

            if (sent) {
              await EventModel.findByIdAndUpdate(
                event._id,
                {
                  $addToSet: {
                    reminderSent: user.email,
                  },
                }
              );
            }
          }
        }
      }
    }
  } catch (err) {
    console.log("Event Reminder Failed:", err);
  } finally {
    reminderRunning = false;
  }
};



// =====================================================
//                  book event
// =====================================================



// Book an event
app.put("/bookevent", async (req, res) => {
  try {
    const event = await EventModel.findById(req.body._id);

    if (!event) {
      res.send({ message: "Event Not Found!" });
    } else if (event.State != "Approved") {
      res.send({ message: "Event Is Not Available!" });
    } else if (event.OwnerEmail == req.body.email) {
      res.send({ message: "You Cannot Book Your Own Event!" });
    } else if (event.attendees.includes(req.body.email)) {
      res.send({ message: "You Already Booked This Event!" });
    } else if (event.attendees.length >= event.NumberOfSets) {
      res.send({ message: "Event Is Fully Booked!" });
    } else if (
      new Date(event.Date + "T" + event.TimeEnd) <= new Date()
    ) {
      res.send({ message: "Event Has Already Ended!" });
    } else {
      const myResult = await EventModel.findOneAndUpdate(
        {
          _id: req.body._id,
          State: "Approved",
          OwnerEmail: { $ne: req.body.email },
          attendees: { $ne: req.body.email },
          $expr: {
            $lt: [
              { $size: "$attendees" },
              "$NumberOfSets",
            ],
          },
        },
        {
          $addToSet: {
            attendees: req.body.email,
          },
        },
        { new: true }
      );

      if (myResult) {
        res.send({
          event: myResult,
          message: "Event Booked Successfully!",
        });

        // Send booking confirmation email
        try {
          const user = await UserModel.findOne({
            email: req.body.email,
          });

          if (user && user.bookingUpdates) {
            await sendNotification(
              user.email,
              "EventHub - Booking Confirmation",
              `Hello ${user.fullname},

Your booking has been confirmed successfully!

Event: ${myResult.Title}
Date: ${myResult.Date}
Time: ${myResult.TimeStart}
Location: ${myResult.Location}
Ticket: 1 General Admission - Free

Please arrive 15 minutes before the event.

Thank you for using EventHub.`
            );
          }
        } catch (err) {
          console.log(err);
        }
      } else {
        res.send({
          message: "Booking Is No Longer Available!",
        });
      }
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Event Booking Failed!" });
  }
});



// Get user bookings
app.get("/getmybookings/:email", async (req, res) => {
  try {
    const myResult = await EventModel.find({
      attendees: req.params.email,
    });

    res.send({
      events: myResult,
      message: "Bookings Found!",
    });
  } catch (err) {
    console.log(err);
    res.send({ message: "Failed to Get Bookings!" });
  }
});


// Cancel booking
app.put("/cancelbooking", async (req, res) => {
  try {
    const event = await EventModel.findOne({
      _id: req.body._id,
      attendees: req.body.email,
    });

    if (!event) {
      res.send({ message: "Booking Not Found!" });
    } else if (
      new Date(event.Date + "T" + event.TimeStart) <= new Date()
    ) {
      res.send({ message: "Event Has Already Started!" });
    } else {
      const myResult = await EventModel.findOneAndUpdate(
        {
          _id: req.body._id,
          attendees: req.body.email,
        },
        {
          $pull: {
            attendees: req.body.email,
          },
        },
        { new: true }
      );

      if (myResult) {
        res.send({
          event: myResult,
          message: "Booking Cancelled Successfully!",
        });

        // Send booking cancellation email
        try {
          const user = await UserModel.findOne({
            email: req.body.email,
          });

          if (user && user.bookingUpdates) {
            await sendNotification(
              user.email,
              "EventHub - Booking Cancellation",
              `Hello ${user.fullname},

Your booking has been cancelled successfully.

Event: ${myResult.Title}
Date: ${myResult.Date}
Time: ${myResult.TimeStart}
Location: ${myResult.Location}

Thank you for using EventHub.`
            );
          }
        } catch (err) {
          console.log(err);
        }
      } else {
        res.send({ message: "Booking Not Found!" });
      }
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Booking Cancellation Failed!" });
  }
});


// =====================================================
//                  attendees management
// =====================================================



// Get event attendees
app.post("/getattendees", async (req, res) => {
  try {
    const event = await EventModel.findOne({
      _id: req.body._id,
      OwnerEmail: req.body.OwnerEmail,
    });

    if (event) {
      const myResult = await UserModel.find(
        {
          email: { $in: event.attendees },
        },
        {
          fullname: 1,
          email: 1,
          PhoneNumber: 1,
          _id: 0,
        }
      );

      res.send({
        event: event,
        attendees: myResult,
        message: "Attendees Found!",
      });
    } else {
      res.send({ message: "Event Not Found!" });
    }
  } catch (err) {
    console.log(err);
    res.send({ message: "Failed to Get Attendees!" });
  }
});




// Check event reminders every minute
setInterval(sendEventReminders, 15 * 60 * 1000);


const PORT = process.env.PORT || 5000;

async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MONGO_URI is not set. Add it in Render > Environment.");
    return;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
    console.log(`MongoDB database "${mongoose.connection.name}" Connected !`);
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
  }
}

app.get("/health", (req, res) =>
  res.json({
    ok: true,
    db: mongoose.connection.readyState === 1,
    allowedOrigins,
  }),
);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});
