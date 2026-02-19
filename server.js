const express = require("express");
const app = express();

app.use(express.json());

let seats = {
    A1: "available",
    A2: "available",
    A3: "available"
};

// View seats
app.get("/seats", (req, res) => {
    res.json(seats);
});

// Book seat (basic)
app.post("/book", (req, res) => {
    const { seat, user } = req.body;

    if (!seats[seat]) {
        return res.status(400).json({ message: "Seat does not exist" });
    }

    if (seats[seat] === "booked") {
        return res.status(400).json({ message: "Seat already booked" });
    }

    seats[seat] = "booked";

    res.json({ message: `Seat ${seat} booked by ${user}` });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
