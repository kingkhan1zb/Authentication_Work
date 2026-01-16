var express = require("express")
var db = require("mongoose")
var cors = require("cors")
var bcrypt = require("bcrypt")
var jwt = require("jsonwebtoken")

var app = express()
app.use(express.json())
app.use(cors())

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../frontend/dist")));
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});



var userSchema = db.Schema({
    "userName": String,
    "userEmail": String,
    "userPassword": String
})

var UserModel = db.model("Users", userSchema, "Users")

var authRoute = app.router

app.use("/api/auth", authRoute)

// Registeration
authRoute.post("/signup", async (req, res) => {
    var content = req.body
    var passwordSalt = await bcrypt.genSalt(13)
    var encryptedPassword = await bcrypt.hash(content.userPassword, passwordSalt)

    var userRecord = await UserModel.insertOne({
        userName: content.userName,
        userEmail: content.userEmail,
        userPassword: encryptedPassword
    })

    res.json({
        message: "User Registered Succesfully"
    })

})

authRoute.post("/login", async (req, res) => {
    var user = await UserModel.findOne({ "userEmail": req.body.userEmail })
    if (!user) return res.status(404).json({ message: "Banda Mojud nahi hn" })

    var verify = await bcrypt.compare(req.body.userPassword, user.userPassword)
    if (!verify) return res.status(500).json({ message: "Password ghalat hn" })

    var token = jwt.sign({ user }, "0123456789abcdefghijklmnopqrstu", { expiresIn: "1h" })

    res.json({
        token,
        message: "Login Successfull"
    })


})


db.connect("mongodb://localhost:27017/Authentication")


app.listen(7500, () => {
    console.log("Application Run ho rahi hn")
})

