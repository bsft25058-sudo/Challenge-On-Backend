const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const Team = require("./models/Team");


const User = require("./models/User");
const Admin = require("./models/Admin");
const bcrypt = require("bcryptjs");

dotenv.config();

connectDB();

// ==========================
// CREATE DEFAULT ADMIN
// ==========================

async function createAdmin() {

    const existingAdmin = await Admin.findOne({

        email: "admin@gameon.com"

    });

    if (!existingAdmin) {

        const hashedPassword = await bcrypt.hash("admin123", 10);

        await Admin.create({

            email: "admin@gameon.com",
            password: hashedPassword

        });

        console.log("✅ Default Admin Created");

    }

}

createAdmin();

const app = express();

app.use(cors());
app.use(express.json());


// ==========================
// Register User API
// ==========================

app.post("/api/register", async (req, res) => {

    try {

        const { username, email, password } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists!"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "User Registered Successfully!"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});
// ==========================
// Login User API
// ==========================

app.post("/api/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        // Find User
        const user = await User.findOne({ email });

        if (!user) {

            return res.status(400).json({

                success: false,
                message: "User not found!"

            });

        }

        // Compare Password

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(400).json({

                success: false,
                message: "Incorrect Password!"

            });

        }

        res.json({

            success: true,

            message: "Login Successful!",

            user: {

                id: user._id,

                username: user.username,

                email: user.email

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});
// ==========================
// ADMIN LOGIN API
// ==========================

app.post("/api/admin/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {

            return res.status(400).json({

                success: false,
                message: "Admin not found!"

            });

        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {

            return res.status(400).json({

                success: false,
                message: "Wrong Password!"

            });

        }

        res.json({

            success: true,
            message: "Admin Login Successful!"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});
// ==========================
// ADMIN GET ALL TEAMS
// ==========================

app.get("/api/admin/teams", async (req, res) => {

    try {

        const teams = await Team.find();

        res.json({

            success: true,
            teams

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});
// ==========================
// ADMIN DELETE TEAM
// ==========================

app.delete("/api/admin/team/:id", async (req, res) => {

    try {

        await Team.findByIdAndDelete(req.params.id);

        res.json({

            success: true,
            message: "Team Deleted Successfully!"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});

// ==========================
// CREATE TEAM API
// ==========================
app.post("/api/team/create", async (req, res) => {

    try {

        const {

            teamName,
            teamLogo,
            email,
            captainName,
            captainUID,
            captainPhone,
            player2Name,
            player2UID,
            player3Name,
            player3UID,
            player4Name,
            player4UID

        } = req.body;

        const existingTeam = await Team.findOne({ teamName });

        if (existingTeam) {

            return res.status(400).json({

                success: false,
                message: "Team name already exists!"

            });

        }
        // Check if this user already has a team
const userTeam = await Team.findOne({ email });

if (userTeam) {

    return res.status(400).json({

        success: false,
        message: "You have already registered a team!"

    });

}
// Check Tournament Capacity
const totalTeams = await Team.countDocuments();

if (totalTeams >= 30) {

    return res.status(400).json({

        success: false,
        message: "Tournament is Full! Registration Closed."

    });

}

        const newTeam = new Team({

            teamName,
            teamLogo,
            email,
            captainName,
            captainUID,
            captainPhone,
            player2Name,
            player2UID,
            player3Name,
            player3UID,
            player4Name,
            player4UID

        });

        await newTeam.save();

        res.status(201).json({

            success: true,
            message: "Team Registered Successfully!"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});
// ==========================
// GET MY TEAM
// ==========================

app.get("/api/team/:email", async (req, res) => {

    try {

        const email = req.params.email;

        const team = await Team.findOne({ email });

        if (!team) {

            return res.status(404).json({

                success: false,
                message: "No Team Found"

            });

        }

        res.json({

            success: true,
            team

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});
// ==========================
// GET ALL TEAMS
// ==========================

app.get("/api/teams", async (req, res) => {

    try {

        const teams = await Team.find();

        res.json({

            success: true,

            teams

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});
// ==========================
// TOURNAMENT STATS
// ==========================

app.get("/api/stats", async (req, res) => {

    try {

        const totalTeams = await Team.countDocuments();

        res.json({

            success: true,

            totalTeams,

            remainingSlots: 30 - totalTeams

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});
app.get("/", (req, res) => {
    res.send("🎮 Game On Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});