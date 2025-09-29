const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

class EmailService {
    static async sendWelcomeEmail(user) {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Welcome to AgriSmart!',
            html: `
        <h1>Welcome to AgriSmart, ${user.name}!</h1>
        <p>Thank you for joining our community of farmers and agricultural experts.</p>
        <p>With AgriSmart, you can:</p>
        <ul>
          <li>Get personalized crop recommendations</li>
          <li>Detect and manage pests</li>
          <li>Connect with buyers and experts</li>
          <li>Access learning resources</li>
        </ul>
        <p>Start exploring the platform today!</p>
        <br>
        <p>Best regards,<br>The AgriSmart Team</p>
      `
        };

        await transporter.sendMail(mailOptions);
    }

    static async sendOrderConfirmation(order) {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: order.buyer.email,
            subject: 'Order Confirmation - AgriSmart',
            html: `
        <h1>Order Confirmed</h1>
        <p>Your order for ${order.quantity} ${order.unit} of ${order.crop.name} has been confirmed.</p>
        <p><strong>Order Details:</strong></p>
        <ul>
          <li>Crop: ${order.crop.name}</li>
          <li>Quantity: ${order.quantity} ${order.unit}</li>
          <li>Price: $${order.pricePerUnit} per ${order.unit}</li>
          <li>Total: $${order.totalAmount}</li>
          <li>Farmer: ${order.farmer.name}</li>
        </ul>
        <p>You will be notified when your order is shipped.</p>
        <br>
        <p>Thank you for using AgriSmart!</p>
      `
        };

        await transporter.sendMail(mailOptions);
    }

    static async sendExpertNotification(expert, user, consultation) {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: expert.user.email,
            subject: 'New Consultation Request - AgriSmart',
            html: `
        <h1>New Consultation Request</h1>
        <p>You have received a new consultation request from ${user.name}.</p>
        <p><strong>Consultation Details:</strong></p>
        <ul>
          <li>Date: ${consultation.date}</li>
          <li>Time: ${consultation.time}</li>
          <li>Duration: ${consultation.duration} minutes</li>
          <li>Topic: ${consultation.topic}</li>
        </ul>
        <p>Please log in to your AgriSmart account to confirm or reschedule this consultation.</p>
        <br>
        <p>Best regards,<br>The AgriSmart Team</p>
      `
        };

        await transporter.sendMail(mailOptions);
    }
}

module.exports = EmailService;