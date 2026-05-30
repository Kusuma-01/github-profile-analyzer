const axios = require("axios");
const db = require("../config/db");

exports.analyzeProfile = async (req, res) => {
  try {
    const username = req.params.username;

    // Fetch GitHub User
    const response = await axios.get(
      `https://api.github.com/users/${username}`
    );

    const user = response.data;

    // Check duplicate profile
    db.query(
      "SELECT * FROM profiles WHERE username = ?",
      [user.login],
      (err, result) => {
        if (err) {
          return res.status(500).json(err);
        }

        // If already exists
        if (result.length > 0) {
          return res.json({
            message: "Profile already analyzed",
            data: result[0]
          });
        }

        // Insert Query
        const sql = `
          INSERT INTO profiles
          (
            username,
            name,
            followers,
            following_count,
            public_repos,
            bio,
            profile_url,
            avatar_url,
            created_at
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
          sql,
          [
            user.login,
            user.name,
            user.followers,
            user.following,
            user.public_repos,
            user.bio,
            user.html_url,
            user.avatar_url,
            new Date(user.created_at)
              .toISOString()
              .slice(0, 19)
              .replace("T", " ")
          ],
          (err, insertResult) => {
            if (err) {
              return res.status(500).json(err);
            }

            res.status(201).json({
              message: "Profile analyzed successfully",
              data: user
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(404).json({
      message: "GitHub user not found",
      error: error.message
    });
  }
};

// Get all profiles
exports.getAllProfiles = (req, res) => {
  db.query("SELECT * FROM profiles", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// Get single profile
exports.getSingleProfile = (req, res) => {
  const username = req.params.username;

  db.query(
    "SELECT * FROM profiles WHERE username = ?",
    [username],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Profile not found"
        });
      }

      res.json(result[0]);
    }
  );
};