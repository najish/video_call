const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "video_call", 
  "root", 
  "Zafer1998@", 
  {
    host: "localhost",
    dialect: "mysql",
    logging: false, 
  }
);

const connectMysql = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to MySQL successfully");
  } catch (err) {
    console.error("❌ Failed to connect to MySQL:", err);
  }
};

module.exports = { sequelize, connectMysql };
