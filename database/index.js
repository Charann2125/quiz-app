const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Path to the quiz data file
const QUIZ_DATA_PATH = path.join(__dirname, "cs_quizzes.json");

// API endpoint for creating quizzes
const API_URL = "http://localhost:5050/api/v1/quizzes/create/688a530abff5ad5b0043f15b";

// JWT token from login or registration response
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODhhNTMwYWJmZjVhZDViMDA0M2YxNWIiLCJpYXQiOjE3NTM4OTY0ODB9.50sdwXAW9pPEJX5SZOAkfME_U7YWIrlJXMtvQZdt73I";

const insertQuizzes = async () => {
  try {
    const quizzes = JSON.parse(fs.readFileSync(QUIZ_DATA_PATH, "utf-8"));

    for (let i = 0; i < quizzes.length; i++) {
      const quiz = quizzes[i];

      const response = await axios.post(API_URL, quiz, {
        headers: {
          "auth-token": TOKEN, // ✅ Fixed to match backend
        },
      });

      console.log(`✅ Inserted quiz ${quiz.title}:`, response.status);
    }

  } catch (err) {
    console.error("❌ Error inserting quizzes:", err.response?.data || err.message);
  }
};

insertQuizzes();
