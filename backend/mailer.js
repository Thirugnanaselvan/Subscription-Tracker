require("dotenv").config();
const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

const subscriptionLinks = JSON.parse(fs.readFileSync(path.join(__dirname, "subscriptionLinks.json"), "utf8"));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendConfirmationEmail = async (sub) => {
  const html = `<p>You have successfully subscribed to <b>${sub.name}</b> (${sub.price}).</p>
                <p>We'll remind you ${sub.alertBefore} day(s) before renewal on <b>${sub.renewalDate}</b>.</p>`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: sub.email,
    subject: `Confirmation: ${sub.name} subscription added`,
    html,
  };

  await transporter.sendMail(mailOptions);
};

const sendReminderEmail = async (sub) => {
  const link = subscriptionLinks[sub.name] || null;
  let html = `<p>Reminder: Only <b>${sub.alertBefore}</b> day(s) left to renew <b>${sub.name}</b> (${sub.price}).</p>`;
  if (link) html += `<p>👉 <a href="${link}">Click here to renew ${sub.name}</a></p>`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: sub.email,
    subject: `Reminder: ${sub.alertBefore} day(s) left for ${sub.name}`,
    html,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendConfirmationEmail, sendReminderEmail };
