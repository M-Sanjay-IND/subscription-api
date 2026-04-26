import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [3, "Name must be at least 3 characters"],
            maxlength: [100, "Name must be less than 100 characters"],
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0, "Price must be a positive number"],
        },
        currency: {
            type: String,
            enum: [
                "USD", "EUR", "GBP", "JPY", "CNY",
                "AUD", "CAD", "CHF", "HKD", "SGD",
                "SEK", "NOK", "NZD", "INR", "BRL"
            ],
            required: [true, "Currency is required"],
            trim: true,
            uppercase: true,
            match: [/^[A-Z]{3}$/, "Currency must be a valid ISO 4217 code"],
        },
        category: {
            type: String,
            enum: ["basic", "standard", "premium"],
            required: [true, "Category is required"],
        },
        frequency: {
            type: String,
            enum: ["daily", "weekly", "monthly", "yearly"],
            required: [true, "Frequency is required"],
        },
        paymentMethod: {
            type: String,
            enum: ["credit_card", "paypal", "bank_transfer", "upi"],
            required: [true, "Payment method is required"],
        },
        status: {
            type: String,
            enum: ["active", "inactive", "cancelled"],
            default: "active",
        },
        startDate: {
            type: Date,
            required: [true, "Start date is required"],
            validate: {
                validator: (value) => {
                    return value <= new Date();
                },
                message: "Start date cannot be in the future",
            },
        },
        renewalDate: {
            type: Date,
            required: [true, "Renewal date is required"],
            validate: {
                validator: function(value) {
                    return value <= this.startDate;
                },
                message: "Renewal date cannot be before start date",
            },
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User reference is required"],
            index: true,
        },
    },
    { timestamps: true }
);

subscriptionSchema.pre("save", function(next) {
    if (!this.renewalDate) {
        const renewalDate = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365,
        };
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalDate[this.frequency]);
    }

    if (this.renewalDate <= this.startDate) {
        this.status = "inactive";
    }

    next();

});

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;