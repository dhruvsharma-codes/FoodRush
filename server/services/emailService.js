// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   host: process.env.EMAIL_HOST,
//   port: process.env.EMAIL_PORT,
//   secure: false,
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// const sendEmail = async ({ to, subject, html }) => {
//   await transporter.sendMail({
//     from: `"FoodRush" <${process.env.EMAIL_USER}>`,
//     to,
//     subject,
//     html,
//   });
// };

// const sendVerificationEmail = async (email, token) => {
//   const url = `${process.env.CLIENT_URL}/verify-email/${token}`;
//   await sendEmail({
//     to: email,
//     subject: "Verify Your Email - FoodRush",
//     html: `<h2>Welcome to FoodRush!</h2>
//            <p>Click below to verify your email:</p>
//            <a href="${url}">Verify Email</a>
//            <p>Link expires in 24 hours.</p>`,
//   });
// };

// const sendResetPasswordEmail = async (email, token) => {
//   const url = `${process.env.CLIENT_URL}/reset-password/${token}`;
//   await sendEmail({
//     to: email,
//     subject: "Reset Password - FoodRush",
//     html: `<h2>Password Reset</h2>
//            <p>Click below to reset your password:</p>
//            <a href="${url}">Reset Password</a>
//            <p>Link expires in 1 hour.</p>`,
//   });
// };

// const sendOrderConfirmation = async (email, order) => {
//   await sendEmail({
//     to: email,
//     subject: `Order Confirmed! #${order.orderId}`,
//     html: `<h2>Your order is confirmed!</h2>
//            <p>Order ID: <b>${order.orderId}</b></p>
//            <p>Total: <b>Rs.${order.pricing.total}</b></p>`,
//   });
// };

// module.exports = {
//   sendVerificationEmail,
//   sendResetPasswordEmail,
//   sendOrderConfirmation,
// };
















const nodemailer = require("nodemailer");
const path = require("path");
const fs = require("fs");
const { generateInvoice } = require("../utils/generateInvoice");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ── Generic send ───────────────────────────────────────────────────────────
const sendEmail = async ({ to, subject, html, attachments = [] }) => {
  await transporter.sendMail({
    from: `"FoodRush 🍔" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    attachments,
  });
};

// ── Email Verification ─────────────────────────────────────────────────────
const sendVerificationEmail = async (email, token) => {
  const url = `${process.env.CLIENT_URL}/verify-email/${token}`;
  await sendEmail({
    to: email,
    subject: "Verify Your Email — FoodRush",
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;background:#1a1917;color:#f5f0eb;border-radius:16px;overflow:hidden">
        <div style="background:#f97316;padding:24px;text-align:center">
          <h1 style="margin:0;color:#fff;font-size:28px">🍔 FoodRush</h1>
        </div>
        <div style="padding:32px">
          <h2 style="margin:0 0 12px">Welcome! Verify your email</h2>
          <p style="color:#a09080;margin:0 0 24px">Click the button below to verify your email address and start ordering.</p>
          <a href="${url}" style="display:inline-block;background:#f97316;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:700">
            Verify Email
          </a>
          <p style="color:#5c5448;font-size:12px;margin-top:24px">Link expires in 24 hours.</p>
        </div>
      </div>
    `,
  });
};

// ── Reset Password ─────────────────────────────────────────────────────────
const sendResetPasswordEmail = async (email, token) => {
  const url = `${process.env.CLIENT_URL}/reset-password/${token}`;
  await sendEmail({
    to: email,
    subject: "Reset Your Password — FoodRush",
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;background:#1a1917;color:#f5f0eb;border-radius:16px;overflow:hidden">
        <div style="background:#f97316;padding:24px;text-align:center">
          <h1 style="margin:0;color:#fff;font-size:28px">🍔 FoodRush</h1>
        </div>
        <div style="padding:32px">
          <h2 style="margin:0 0 12px">Reset your password</h2>
          <p style="color:#a09080;margin:0 0 24px">Click below to set a new password. Link expires in 1 hour.</p>
          <a href="${url}" style="display:inline-block;background:#f97316;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:700">
            Reset Password
          </a>
        </div>
      </div>
    `,
  });
};

// ── Order Confirmation with Invoice PDF ────────────────────────────────────
const sendOrderConfirmation = async (email, order) => {
  // Generate PDF invoice
  let attachments = [];
  try {
    const { filePath, fileName } = await generateInvoice(order);
    attachments = [{
      filename: fileName,
      path: filePath,
      contentType: "application/pdf",
    }];
  } catch (err) {
    console.error("Invoice generation failed:", err.message);
    // Still send email even if PDF fails
  }

  // Build items table rows
  const itemRows = order.items?.map((item) => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #2a2825;color:#a09080">${item.name}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #2a2825;text-align:center;color:#a09080">×${item.quantity}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #2a2825;text-align:right;color:#f5f0eb;font-weight:600">₹${item.price * item.quantity}</td>
    </tr>
  `).join("") || "";

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:20px;background:#0f0e0d;font-family:'Segoe UI',sans-serif">
      <div style="max-width:520px;margin:0 auto">

        <!-- Header -->
        <div style="background:linear-gradient(135deg,#f97316,#c2410c);border-radius:16px 16px 0 0;padding:28px;text-align:center">
          <div style="font-size:40px;margin-bottom:8px">🍔</div>
          <h1 style="margin:0;color:#fff;font-size:26px;font-weight:800">FoodRush</h1>
          <p style="margin:6px 0 0;color:rgba(255,255,255,0.8);font-size:14px">Your order is confirmed!</p>
        </div>

        <!-- Body -->
        <div style="background:#1a1917;padding:28px;border:1px solid #2a2825;border-top:none">

          <!-- Success badge -->
          <div style="background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);border-radius:10px;padding:14px 18px;margin-bottom:24px;display:flex;align-items:center;gap:10px">
            <span style="font-size:20px">✅</span>
            <div>
              <div style="color:#22c55e;font-weight:700;font-size:15px">Order Placed Successfully!</div>
              <div style="color:#a09080;font-size:12px;margin-top:2px">Order ID: <strong style="color:#f5f0eb">${order.orderId}</strong></div>
            </div>
          </div>

          <!-- Order details -->
          <div style="margin-bottom:20px">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px">
              <span style="color:#5c5448;font-size:12px;text-transform:uppercase;letter-spacing:1px">Restaurant</span>
              <span style="color:#f5f0eb;font-weight:600">${order.restaurant?.name || "Restaurant"}</span>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px">
              <span style="color:#5c5448;font-size:12px;text-transform:uppercase;letter-spacing:1px">Estimated Delivery</span>
              <span style="color:#f97316;font-weight:700">🕒 30-45 minutes</span>
            </div>
            <div style="display:flex;justify-content:space-between">
              <span style="color:#5c5448;font-size:12px;text-transform:uppercase;letter-spacing:1px">Payment</span>
              <span style="color:#22c55e;font-weight:600;text-transform:capitalize">${order.payment?.method === "cod" ? "Cash on Delivery" : "Online — Paid ✅"}</span>
            </div>
          </div>

          <!-- Items table -->
          <div style="background:#211f1c;border-radius:10px;overflow:hidden;margin-bottom:20px">
            <div style="padding:12px 16px;border-bottom:1px solid #2a2825">
              <span style="color:#5c5448;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-weight:700">Your Items</span>
            </div>
            <table style="width:100%;border-collapse:collapse">
              ${itemRows}
            </table>
          </div>

          <!-- Pricing -->
          <div style="background:#211f1c;border-radius:10px;padding:16px;margin-bottom:24px">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px">
              <span style="color:#a09080;font-size:13px">Subtotal</span>
              <span style="color:#f5f0eb">₹${order.pricing?.subtotal}</span>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px">
              <span style="color:#a09080;font-size:13px">Delivery Fee</span>
              <span style="color:#f5f0eb">₹${order.pricing?.deliveryFee}</span>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px">
              <span style="color:#a09080;font-size:13px">Tax</span>
              <span style="color:#f5f0eb">₹${order.pricing?.tax}</span>
            </div>
            ${order.pricing?.discount > 0 ? `
            <div style="display:flex;justify-content:space-between;margin-bottom:8px">
              <span style="color:#22c55e;font-size:13px">Discount</span>
              <span style="color:#22c55e">-₹${order.pricing?.discount}</span>
            </div>` : ""}
            <div style="border-top:1px solid #2a2825;margin-top:10px;padding-top:10px;display:flex;justify-content:space-between">
              <span style="color:#f5f0eb;font-weight:800;font-size:16px">Total</span>
              <span style="color:#f97316;font-weight:900;font-size:20px">₹${order.pricing?.total}</span>
            </div>
          </div>

          <!-- Delivery address -->
          ${order.deliveryAddress ? `
          <div style="background:#211f1c;border-radius:10px;padding:14px 16px;margin-bottom:24px">
            <div style="color:#5c5448;font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">📍 Delivery Address</div>
            <div style="color:#a09080;font-size:13px">${order.deliveryAddress.street}, ${order.deliveryAddress.city} - ${order.deliveryAddress.pincode || ""}</div>
          </div>` : ""}

          <!-- PDF note -->
          <div style="background:rgba(249,115,22,0.08);border:1px solid rgba(249,115,22,0.2);border-radius:10px;padding:14px;margin-bottom:24px;text-align:center">
            <span style="font-size:16px">📄</span>
            <span style="color:#f97316;font-size:13px;font-weight:600;margin-left:8px">Invoice attached as PDF</span>
          </div>

          <!-- Track order button -->
          <div style="text-align:center;margin-bottom:24px">
            <a href="${process.env.CLIENT_URL}/orders"
              style="display:inline-block;background:#f97316;color:#fff;padding:14px 32px;border-radius:12px;text-decoration:none;font-weight:700;font-size:15px">
              🛵 Track Your Order
            </a>
          </div>

          <!-- Footer -->
          <div style="text-align:center;border-top:1px solid #2a2825;padding-top:20px">
            <p style="color:#5c5448;font-size:12px;margin:0">Thank you for ordering with FoodRush! 🍔</p>
            <p style="color:#5c5448;font-size:11px;margin:6px 0 0">Questions? Reply to this email or contact support@foodrush.com</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: email,
    subject: `✅ Order Confirmed! #${order.orderId} — FoodRush`,
    html,
    attachments,
  });

  console.log(`📧 Order confirmation sent to ${email}`);
};

module.exports = {
  sendVerificationEmail,
  sendResetPasswordEmail,
  sendOrderConfirmation,
};