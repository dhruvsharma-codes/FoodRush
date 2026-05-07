const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

exports.generateInvoice = (order) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const fileName = `invoice_${order.orderId}.pdf`;
    const filePath = path.join(__dirname, "../uploads", fileName);

    // Ensure uploads folder exists
    if (!fs.existsSync(path.join(__dirname, "../uploads"))) {
      fs.mkdirSync(path.join(__dirname, "../uploads"), { recursive: true });
    }

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // ── Header ──
    doc.fontSize(22).font("Helvetica-Bold").text("FoodRush", 50, 50);
    doc.fontSize(10).font("Helvetica").fillColor("#888").text("Online Food Delivery", 50, 78);
    doc.fillColor("#000");

    doc.moveTo(50, 100).lineTo(550, 100).stroke("#e5e7eb");

    // ── Invoice Info ──
    doc.fontSize(18).font("Helvetica-Bold").text("INVOICE", 50, 115);
    doc.fontSize(10).font("Helvetica")
      .text(`Invoice #: ${order.orderId}`, 50, 140)
      .text(`Date: ${new Date(order.createdAt).toLocaleDateString("en-IN")}`, 50, 155)
      .text(`Status: ${order.status.toUpperCase()}`, 50, 170);

    // ── Customer Info ──
    doc.fontSize(12).font("Helvetica-Bold").text("Bill To:", 350, 115);
    doc.fontSize(10).font("Helvetica")
      .text(order.customer?.name || "Customer", 350, 135)
      .text(order.customer?.email || "", 350, 150)
      .text(order.deliveryAddress?.street || "", 350, 165)
      .text(`${order.deliveryAddress?.city || ""} - ${order.deliveryAddress?.pincode || ""}`, 350, 180);

    doc.moveTo(50, 210).lineTo(550, 210).stroke("#e5e7eb");

    // ── Items Table ──
    doc.fontSize(10).font("Helvetica-Bold")
      .text("Item", 50, 225)
      .text("Qty", 320, 225)
      .text("Price", 380, 225)
      .text("Total", 460, 225);

    doc.moveTo(50, 240).lineTo(550, 240).stroke("#e5e7eb");

    let y = 255;
    order.items.forEach((item) => {
      doc.fontSize(10).font("Helvetica")
        .text(item.name, 50, y, { width: 260 })
        .text(item.quantity.toString(), 320, y)
        .text(`Rs.${item.price}`, 380, y)
        .text(`Rs.${item.price * item.quantity}`, 460, y);
      y += 22;
    });

    doc.moveTo(50, y + 5).lineTo(550, y + 5).stroke("#e5e7eb");
    y += 20;

    // ── Pricing Summary ──
    const rows = [
      ["Subtotal", `Rs.${order.pricing.subtotal}`],
      ["Delivery Fee", `Rs.${order.pricing.deliveryFee}`],
      ["Tax (5%)", `Rs.${order.pricing.tax}`],
    ];
    if (order.pricing.discount > 0)
      rows.push(["Discount", `-Rs.${order.pricing.discount}`]);

    rows.forEach(([label, val]) => {
      doc.fontSize(10).font("Helvetica")
        .text(label, 380, y)
        .text(val, 460, y);
      y += 18;
    });

    doc.moveTo(380, y + 3).lineTo(550, y + 3).stroke("#000");
    y += 10;

    doc.fontSize(12).font("Helvetica-Bold")
      .text("TOTAL", 380, y)
      .text(`Rs.${order.pricing.total}`, 460, y);

    // ── Payment Info ──
    y += 40;
    doc.moveTo(50, y).lineTo(550, y).stroke("#e5e7eb");
    y += 15;
    doc.fontSize(10).font("Helvetica")
      .fillColor("#888")
      .text(`Payment Method: ${order.payment.method.toUpperCase()}`, 50, y)
      .text(`Payment Status: ${order.payment.status.toUpperCase()}`, 50, y + 15);

    // ── Footer ──
    doc.fontSize(9).fillColor("#aaa")
      .text("Thank you for ordering with FoodRush!", 50, 720, { align: "center", width: 500 })
      .text("For support: support@foodrush.com", 50, 735, { align: "center", width: 500 });

    doc.end();

    stream.on("finish", () => resolve({ fileName, filePath }));
    stream.on("error", reject);
  });
};