const ejsMate = require("ejs-mate");
const express = require("express");
const expressSession = require("express-session");
const flash = require("connect-flash");
const ErrorHandler = require("./utils/ErrorHandler");
// const Joi = require("joi");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const path = require("path");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user");
const app = express();
// const cors = require('cors');
// require('dotenv').config();
// const port = process.env.PORT || 8080;

//models

//schemas

// connect to mongodb
mongoose
  .connect("mongodb://127.0.0.1/bestpoints")
  .then((result) => {
    console.log("connected to mongodb");
  })
  .catch((err) => {
    console.log(err);
  });




  // const { MongoClient, ServerApiVersion } = require('mongodb');
  // const uri = "mongodb+srv://gyonlawu_db_user:u9dIv8yG7dpFrCKc@bestpoints.zx8lm0f.mongodb.net/?appName=bestpoints";
  
  // // Create a MongoClient with a MongoClientOptions object to set the Stable API version
  // const client = new MongoClient(uri, {
  //   serverApi: {
  //     version: ServerApiVersion.v1,
  //     strict: true,
  //     deprecationErrors: true,
  //   }
  // });
  
  // async function run() {
  //   try {
  //     // Connect the client to the server	(optional starting in v4.7)
  //     await client.connect();
  //     // Send a ping to confirm a successful connection
  //     await client.db("admin").command({ ping: 1 });
  //     console.log("Pinged your deployment. You successfully connected to MongoDB!");
  //   } finally {
  //     // Ensures that the client will close when you finish/error
  //     await client.close();
  //   }
  // }
  // run().catch(console.dir);
  

//set view engine
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//midleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(
  expressSession({
    secret: "this-is-a-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

app.use(express.json());
// app.use(cors());

app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  next();
});

//error handler

//route

app.get("/", (req, res) => {
  res.render("home");
});

app.use("/", require("./routes/auth"));
app.use("/places", require("./routes/places"));
app.use("/places/:place_id/reviews", require("./routes/reviews"));

app.all("*", (req, res, next) => {
  next(new ErrorHandler());
});

// app.get("/seed/place", async (req, res) => {
//   const place = new Place({
//     title: "Empire State Building",
//     price: "$9999999",
//     description: "A Great Building",
//     location: "New York, NY",
//   });
//   await place.save();
//   res.send(place);
// });

app.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = "oh no, something went wrong!";
  // res.status(500).send("Something broke!");
  res.status(statusCode).render("error", { err });
});


app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });

app.listen(3000, () => {
  console.log(`server is running on http://127.0.0.1:3000`);
});
