
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    role: {
        type: String,
        enum: ["customer", "admin"],
        default: "customer"
    },

    isActive: {
        type: Boolean,
        default: true
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },

    otpHash: {
        type: String,
        select: false
    },

    otpExpiresAt: {
        type: Date,
        select: false
    },

    otpAttempts: {
        type: Number,
        default: 0,
        select: false
    },

    otpLastSentAt: {
        type: Date,
        select: false
    },

    
    measurements: {
        type: [
            {
                _id: false,

                garmentType: {
                    type: String,
                    required: true,
                    trim: true
                },

                values: {
                    type: mongoose.Schema.Types.Mixed,
                    required: true,
                    validate: {
                        validator: function(value) {
                            return (
                                typeof value === "object" &&
                                value !== null &&
                                !Array.isArray(value)
                            );
                        },
                        message: "Measurements must be an object"
                    }
                }
            }
        ],

        default: [],

        validate: {
            validator: function(measurements) {
                const types = measurements.map(
                    item => item.garmentType.toLowerCase()
                );

                return types.length === new Set(types).size;
            },

            message: "Duplicate garment types are not allowed"
        }
    }

},{
        timestamps: false
    });

module.exports = mongoose.model("User", userSchema);
