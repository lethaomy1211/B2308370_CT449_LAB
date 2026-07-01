const express = require("express");
const cors = require("cors");
const contactsRouter = require("./app/routes/contact.route"); 
const ApiError = require("./app/api-error"); //Chèn thêm

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to contact book application." });
});

app.use("/api/contacts", contactsRouter); 

//Chèn thêm middleware xử lý lỗi 404 
app.use((req, res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

//Chèn thêm middleware xử lý lỗi tập trung (Error-handling middleware)
app.use((err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;
