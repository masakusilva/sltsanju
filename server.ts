import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for submitting trip inquiries or contact messages
  app.post("/api/submit-trip", async (req, res) => {
    const { fullName, name, email, phone, phoneNumber, subject: inquirySubject, ...details } = req.body;

    const senderName = fullName || name;
    const senderEmail = email;
    const senderPhone = phone || phoneNumber;
    const isTripInquiry = !!req.body.destinations || !!req.body.arrivalDate;
    const type = isTripInquiry ? 'Trip Inquiry' : 'Contact Message';

    // Validate required fields
    if (!senderName || !senderEmail) {
      return res.status(400).json({ error: "Name and Email are required." });
    }

    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const subject = inquirySubject || `New ${type} from ${senderName}`;

      const mailOptions = {
        from: process.env.EMAIL_USER || 'noreply@sanjutours.com',
        to: 'infosanjutours@gmail.com',
        subject: subject,
        text: `
          New ${type} Details:
          -------------------------
          Name: ${senderName}
          Email: ${senderEmail}
          Phone/WhatsApp: ${senderPhone || 'Not provided'}
          
          Details:
          ${JSON.stringify(details, null, 2)}
        `,
        html: `
          <h2>New ${type}</h2>
          <p><strong>Name:</strong> ${senderName}</p>
          <p><strong>Email:</strong> ${senderEmail}</p>
          <p><strong>Phone/WhatsApp:</strong> ${senderPhone || 'Not provided'}</p>
          <h3>Details:</h3>
          <pre>${JSON.stringify(details, null, 2)}</pre>
        `,
      };

      // Only attempt to send if credentials are provided
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully to infosanjutours@gmail.com");
      } else {
        console.warn("Email credentials not configured. Inquiry received but email not sent.");
        // We still return success to the client so the UI doesn't break, 
        // but we log the warning on the server.
      }

      res.status(200).json({ message: "Inquiry submitted successfully!" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to submit inquiry. Please try again later." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
