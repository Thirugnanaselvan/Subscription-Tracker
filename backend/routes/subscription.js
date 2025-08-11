const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const { sendConfirmationEmail } = require("../mailer");

const DATA_FILE = path.join(__dirname, "../subscription.json");

router.post("/", async (req, res) => {
  const { name, price, renewalDate, alertBefore, email } = req.body;
  const sub = { name, price, renewalDate, alertBefore, email, notified: [] };

  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    const subscriptions = JSON.parse(data);
    subscriptions.push(sub);

    fs.writeFileSync(DATA_FILE, JSON.stringify(subscriptions, null, 2));

    console.log(`${sub.name} is added, reminder will be sent ${alertBefore} day(s) before renewal on ${renewalDate}.`);

    await sendConfirmationEmail(sub);
    console.log(`=> Confirmation mail sent to ${sub.email}`);

    // mark that we already sent confirmation
    sub.notified.push("confirmation");
    fs.writeFileSync(DATA_FILE, JSON.stringify(subscriptions, null, 2));

    res.json({ message: "Subscription added and confirmation email sent!" });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
