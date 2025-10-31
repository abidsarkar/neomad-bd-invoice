import { Download } from "lucide-react";
import jsPDF from "jspdf";

export default function InvoicePreview({ invoiceData, subtotal, total }) {
  const generatePDF = () => {
    const pdf = new jsPDF("p", "mm", "a4");
    let yPosition = 20;

    // Add company header
   const imgX = 10; // X position for the top-left of the image box
const imgY = 10; // Y position for the top-left of the image box
const imgSize = 30; // Image width and height (must be equal for a perfect circle)
const radius = imgSize / 2; // Radius of the circle
const centerX = imgX + radius; // Center X coordinate of the circle
const centerY = imgY + radius; // Center Y coordinate of the circle

// 1. Save the current graphics state (enables later restoration)
pdf.internal.write('q');

// 2. Draw the circle path (use 'n' style for no stroke or fill, just path creation)
pdf.circle(centerX, centerY, radius, 'n'); 

// 3. Apply the clip
pdf.clip();

// 4. Add the image - it will be clipped into the circle path
pdf.addImage(
    "./Gemini_Generated_Image_jfoc08jfoc08jfoc.png",
    "png",
    imgX,
    imgY,
    imgSize,
    imgSize
);
    // Invoice number and date
    pdf.setFontSize(16);
    pdf.setTextColor(0, 0, 0);
    pdf.text(`INVOICE #${invoiceData.invoiceNumber}`, 150, yPosition, {
      align: "right",
    });
    pdf.setFontSize(12);
    pdf.text(`Date: ${invoiceData.date}`, 150, yPosition + 8, {
      align: "right",
    });

    yPosition += 30;

    // From/To sections
    pdf.setFontSize(14);
    pdf.text("From:", 20, yPosition);
    pdf.text("Bill To:", 110, yPosition);

    pdf.setFontSize(10);
    yPosition += 8;

    // From details
    pdf.text(invoiceData.from.name, 20, yPosition);
    pdf.text(invoiceData.to.name || "Name:", 110, yPosition);

    yPosition += 5;
    const fromAddressLines = pdf.splitTextToSize(invoiceData.from.address, 80);
    const toAddressLines = pdf.splitTextToSize(
      invoiceData.to.address || "Address:",
      80
    );

    fromAddressLines.forEach((line, index) => {
      pdf.text(line, 20, yPosition + index * 5);
    });

    toAddressLines.forEach((line, index) => {
      pdf.text(line, 110, yPosition + index * 5);
    });

    yPosition +=
      Math.max(fromAddressLines.length, toAddressLines.length) * 5 + 5;

    // Contact info
    pdf.text(`Email: ${invoiceData.from.email}`, 20, yPosition);
    pdf.text(`Phone: ${invoiceData.from.phone}`, 20, yPosition + 5);

    pdf.text(`Email: ${invoiceData.to.email || "Email:"}`, 110, yPosition);
    pdf.text(`Phone: ${invoiceData.to.phone || "Phone:"}`, 110, yPosition + 5);

    yPosition += 15;

    // Table header
    pdf.setFillColor(243, 244, 246);
    pdf.rect(20, yPosition, 170, 10, "F");
    pdf.setFontSize(12);
    pdf.setTextColor(0, 0, 0);
    pdf.text("Description", 22, yPosition + 7);
    pdf.text("Qty", 120, yPosition + 7);
    pdf.text("Price", 140, yPosition + 7);
    pdf.text("Amount", 170, yPosition + 7, { align: "right" });

    yPosition += 12;

    // Items
    pdf.setFontSize(10);
    invoiceData.items.forEach((item) => {
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 20;
      }

      const descriptionLines = pdf.splitTextToSize(
        item.description || "Item description",
        80
      );

      descriptionLines.forEach((line, index) => {
        if (index === 0) {
          pdf.text(line, 22, yPosition + 5);
        } else {
          pdf.text(line, 22, yPosition + 5 + index * 4);
        }
      });

      const lineHeight = Math.max(descriptionLines.length * 4, 8);

      pdf.text(item.quantity.toString(), 120, yPosition + 5);
      pdf.text(`$${item.price.toFixed(2)}`, 140, yPosition + 5);
      pdf.text(`$${item.amount.toFixed(2)}`, 170, yPosition + 5, {
        align: "right",
      });
      yPosition += lineHeight;
    });

    yPosition += 10;

    // Totals
    pdf.setFontSize(11);
    pdf.text(`Subtotal: $${subtotal.toFixed(2)}`, 140, yPosition, {
      align: "right",
    });
    yPosition += 6;
    pdf.setFontSize(12);
    pdf.setFont(undefined, "bold");
    pdf.text(`Total: $${total.toFixed(2)}`, 140, yPosition, { align: "right" });

    // Notes
    if (invoiceData.notes) {
      yPosition += 20;
      pdf.setFont(undefined, "normal");
      pdf.setFontSize(11);
      pdf.text("Notes:", 20, yPosition);
      const notesLines = pdf.splitTextToSize(invoiceData.notes, 170);
      notesLines.forEach((line, index) => {
        pdf.text(line, 20, yPosition + 6 + index * 5);
      });
    }

    // Terms
    yPosition = 270;
    pdf.setFontSize(9);
    pdf.setTextColor(0, 0, 0);
    const termsLines = pdf.splitTextToSize(invoiceData.terms, 170);
    termsLines.forEach((line, index) => {
      pdf.text(line, 20, yPosition + index * 4);
    });

    pdf.save(`invoice-${invoiceData.invoiceNumber}.pdf`);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-black">Preview</h2>
        <button
          onClick={generatePDF}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          <Download size={16} />
          Download PDF
        </button>
      </div>

      {/* HTML Preview */}
      <div className="bg-white p-8 border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-black">NEOMAD BD</h1>
            <p className="text-black">Invoice</p>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-semibold text-black">
              INVOICE #{invoiceData.invoiceNumber}
            </h2>
            <p className="text-black">Date: {invoiceData.date}</p>
          </div>
        </div>

        {/* From/To */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-2 text-black">From:</h3>
            <p className="font-medium text-black">{invoiceData.from.name}</p>
            <p className="text-black whitespace-pre-line">
              {invoiceData.from.address}
            </p>
            <p className="text-black">Email: {invoiceData.from.email}</p>
            <p className="text-black">Phone: {invoiceData.from.phone}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-black">Bill To:</h3>
            <p className="font-medium text-black">
              {invoiceData.to.name || "Client Name"}
            </p>
            <p className="text-black whitespace-pre-line">
              {invoiceData.to.address || "Client Address"}
            </p>
            <p className="text-black">
              Email: {invoiceData.to.email || "client@email.com"}
            </p>
            <p className="text-black">
              Phone: {invoiceData.to.phone || "Client Phone"}
            </p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full mb-8">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-2 text-black">Description</th>
              <th className="text-right py-2 text-black">Qty</th>
              <th className="text-right py-2 text-black">Price</th>
              <th className="text-right py-2 text-black">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item) => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-3 text-black">
                  {item.description || "Item description"}
                </td>
                <td className="text-right py-3 text-black">{item.quantity}</td>
                <td className="text-right py-3 text-black">
                  ${item.price.toFixed(2)}
                </td>
                <td className="text-right py-3 text-black">
                  ${item.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-64">
            <div className="flex justify-between py-2">
              <span className="text-black">Subtotal:</span>
              <span className="text-black">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 font-bold text-lg border-t border-gray-300">
              <span className="text-black">Total:</span>
              <span className="text-black">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoiceData.notes && (
          <div className="mt-8">
            <h3 className="font-semibold mb-2 text-black">Notes:</h3>
            <p className="text-black whitespace-pre-line">
              {invoiceData.notes}
            </p>
          </div>
        )}

        {/* Terms */}
        <div className="mt-8 pt-4 border-t border-gray-300">
          <p className="text-sm text-black">{invoiceData.terms}</p>
        </div>
      </div>
    </div>
  );
}
