import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import UserRouter from "./routers/User.router.js"
import roomRouter from './routers/Room.router.js';
import userRouter from './routers/User.router.js'
import customerRouter from './routers/customer.router.js'
import BookingRouter from "./routers/Booking.router.js";
import checkInOutRouter from "./routers/checkInOut.routetr.js"
import StaffRouter from "./routers/Staff.router.js"
import BillingRouter from "./routers/Billing.router.js"
import ReportRouter from "./routers/Report.rourer.js"
import connectDB from './config/db.js';



const app =express();
app.use (express.json());
app.use(cors())
dotenv.config({path: './back-end/.env'});
app.use('/api/rooms', roomRouter);
app.use ('/api/Users', UserRouter);
app.use('/api/customer', customerRouter);
app.use('/api/Booking', BookingRouter)
app.use("/api/checkInOut", checkInOutRouter)
app.use ("/api/staff", StaffRouter)
app.use ("/api/Billing", BillingRouter)
app.use ("/api/reports", ReportRouter)


const port =process.env.PORT || 4000;
app.listen(port,()=>{
    connectDB();

    console.log(`the server is running at ${port}`)
});
