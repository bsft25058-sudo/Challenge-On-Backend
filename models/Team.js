const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    teamName: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    teamLogo: {
        type: String,
        default: ""
    },

    captainName: {
        type: String,
        required: true
    },

    captainUID: {
        type: String,
        required: true
    },

    captainPhone: {
        type: String,
        required: true
    },

    player2Name: {
        type: String,
        default: ""
    },

    player2UID: {
        type: String,
        default: ""
    },

    player3Name: {
        type: String,
        default: ""
    },

    player3UID: {
        type: String,
        default: ""
    },

    player4Name: {
        type: String,
        default: ""
    },

    player4UID: {
        type: String,
        default: ""
    },
    email: {
    type: String,
    required: true
},
    
    status: {
        type: String,
        default: "Registered"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Team", teamSchema);