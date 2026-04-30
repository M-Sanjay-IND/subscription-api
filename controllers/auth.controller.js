import mongoose from "mongoose";

export const signUp = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            await session.abortTransaction();
            return res.status(400).json({ success: false, error: "All fields are required" });
        }
        
        await session.commitTransaction();
        res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (error) {
        await session.abortTransaction();
        res.status(500).json({ success: false, error: "Server Error" });
    }
};

export const logIn = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        
        // Your log-in logic here
        await session.commitTransaction();
        res.status(200).json({ success: true, message: "User logged in successfully" });
    } catch (error) {
        await session.abortTransaction();
        res.status(500).json({ success: false, error: "Server Error" });
    }
};

export const logOut = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        //log-out logic here
        await session.commitTransaction();
        res.status(200).json({ success: true, message: "User logged out successfully" });
    } catch (error) {
        await session.abortTransaction();
        res.status(500).json({ success: false, error: "Server Error" });
    }
};