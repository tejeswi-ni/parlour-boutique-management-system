require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const {notFound} = require("./middleware/notFoundMiddleware");
const {errorHandler} = require("./middleware/errorMiddleware");


const app = express();

app.use(express.json());


app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
    await connectDB();

    app.listen(process.env.PORT || 5000, () => {
        console.log("Server running");
    });
};

startServer();