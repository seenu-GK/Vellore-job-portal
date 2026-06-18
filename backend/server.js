const express = require("express");
const cors = require("cors");
const getConnection = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* Home Route */
app.get("/", (req, res) => {
  res.send("HireSphere Backend Running");
});

/* Oracle Connection Test */
app.get("/test-db", async (req, res) => {
  let connection;

  try {
    connection = await getConnection();

    const result = await connection.execute(
      `SELECT 'Oracle Connected Successfully' MSG FROM dual`
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  } finally {
    if (connection) {
      await connection.close();
    }
  }
});

/* Registration API */
app.post("/api/register", async (req, res) => {
  let connection;

  try {
    const {
      fullName,
      email,
      password,
      mobile,
      userType,
    } = req.body;

    console.log("Received Data:", req.body);

    connection = await getConnection();

    // Check if email already exists
    const existingUser = await connection.execute(
      `SELECT EMAIL
       FROM SYSTEM.USERS
       WHERE EMAIL = :email`,
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Insert User
    await connection.execute(
      `INSERT INTO SYSTEM.USERS
      (
        FULL_NAME,
        EMAIL,
        PASSWORD_HASH,
        MOBILE_NUMBER,
        ROLE
      )
      VALUES
      (
        :fullName,
        :email,
        :password,
        :mobile,
        :role
      )`,
      {
        fullName,
        email,
        password,
        mobile,
        role: userType.toUpperCase(),
      },
      {
        autoCommit: true,
      }
    );

    res.status(201).json({
      success: true,
      message: "Registration Successful",
    });

  } catch (err) {
    console.error("Registration Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  } finally {
    if (connection) {
      await connection.close();
    }
  }
});

/* Login API */
app.post("/api/login", async (req, res) => {
  let connection;

  try {
    const { email, password } = req.body;

    connection = await getConnection();

    const result = await connection.execute(
      `SELECT
          USER_ID,
          FULL_NAME,
          EMAIL,
          PASSWORD_HASH,
          ROLE
       FROM SYSTEM.USERS
       WHERE EMAIL = :email`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email",
      });
    }

    const user = result.rows[0];

    if (user[3] !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login Successful",
      user: {
        id: user[0],
        fullName: user[1],
        email: user[2],
        role: user[4],
      },
    });

  } catch (err) {
    console.error("Login Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  } finally {
    if (connection) {
      await connection.close();
    }
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});