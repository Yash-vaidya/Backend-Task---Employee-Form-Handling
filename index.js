const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
let employees = [];

// Routes

// GET / 
app.get("/", (req, res) => {
    res.render("index", { title: "Employee Form" });
});

// POST 
app.post("/add-employee", (req, res) => {
    const { name, age, department, designation, salary, location } = req.body;

    employees.push({ name, age, department, designation, salary, location });

    res.redirect("/employees");
});

app.get("/employees", (req, res) => {
    res.render("employees", { title: "Employee Records", employees });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
