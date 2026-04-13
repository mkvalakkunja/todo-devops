const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(cors({
  origin: "*", 
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));
app.use(bodyParser.json());

const pool = new Pool({
  user: "postgres",
  host: "postgres",
  database: "todo",
  password: "postgres",
  port: 5432,
});

app.get("/todos", async (req, res) => {
  const result = await pool.query("SELECT * FROM todos");
  res.json(result.rows);
});

app.post("/todos", async (req, res) => {
  const { task } = req.body;
  await pool.query("INSERT INTO todos(task) VALUES($1)", [task]);
  res.send("Added");
});

app.listen(5000, () => console.log("Backend running on port 5000"));