const express = require("express")
const cors = require("cors")
const { createClient } = require("@supabase/supabase-js")

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static("public"))

// Supabase setup
const supabase = createClient(
  "https://aafkhhcufgvqeztvxtqu.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhZmtoaGN1Zmd2cWV6dHZ4dHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NzYwNjUsImV4cCI6MjA5MzA1MjA2NX0.1EzuOnVh7kqm3v2uXtBHGMewJKlZr8y4Nezk-aVdk2o"
)

// login API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      })
    }

    res.json({
      success: true,
      user: data.user,
      session: data.session
    })

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error"
    })
  }
})

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000")
})