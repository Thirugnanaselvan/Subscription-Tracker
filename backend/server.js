require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const { sendConfirmationEmail, sendReminderEmail } = require("./mailer");

const app = express();
app.use(express.json());
app.use(cors());

const DATA_FILE = path.join(__dirname, "subscription.json");

// Routes
const subscriptionRoutes = require("./routes/subscription");
app.use("/subscriptions", subscriptionRoutes);

// Load and send confirmation email immediately (handled in route)
app.get("/", (req, res) => {
  res.send("Subscription Tracker API is running!");
});

// Cron job to check every minute (or change to 0 8 * * * for 8 AM daily)
cron.schedule("* * * * *", async () => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const subscriptions = JSON.parse(data);
    const today = new Date();

    for (const sub of subscriptions) {
      const renewal = new Date(sub.renewalDate);
      const diffDays = Math.ceil((renewal - today) / (1000 * 60 * 60 * 24));
      const reminderKey = `d-${sub.alertBefore}`;

      console.log(`🔍 Checking: ${sub.name} | Days left: ${diffDays} | Reminder at: ${sub.alertBefore} | Notified: ${sub.notified}`);

      if (diffDays === parseInt(sub.alertBefore) && !sub.notified.includes(reminderKey)) {
        await sendReminderEmail(sub);
        console.log(`=> Reminder mail sent successfully for ${sub.name}`);
        sub.notified.push(reminderKey);
      }
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(subscriptions, null, 2));
  } catch (err) {
    console.error("❌ Cron job error:", err);
  }
});

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
