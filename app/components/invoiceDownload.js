import { Download } from 'lucide-react';
import jsPDF from 'jspdf';

export default function InvoiceDownload({ invoiceData, subtotal, taxAmount, total }) {

  const generatePDF = () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    let yPosition = 20;

    // Add company header
    pdf.setFontSize(20);
    pdf.setTextColor(37, 99, 235); // Blue color
    pdf.text('NEOMAD BD', 20, yPosition);
    pdf.setFontSize(12);
    pdf.setTextColor(75, 85, 99); // Gray color
    pdf.text('Invoice', 20, yPosition + 8);

    // Invoice number and date
    pdf.setFontSize(16);
    pdf.setTextColor(0, 0, 0);
    pdf.text(`INVOICE #${invoiceData.invoiceNumber}`, 150, yPosition);
    pdf.setFontSize(12);
    pdf.text(`Date: ${invoiceData.date}`, 150, yPosition + 8);

    yPosition += 30;

    // From/To sections
    pdf.setFontSize(14);
    pdf.text('From:', 20, yPosition);
    pdf.text('Bill To:', 110, yPosition);
    
    pdf.setFontSize(10);
    yPosition += 8;
    pdf.text(invoiceData.from.name, 20, yPosition);
    pdf.text(invoiceData.to.name || 'Client Name', 110, yPosition);
    
    yPosition += 5;
    pdf.text(invoiceData.from.address, 20, yPosition);
    pdf.text(invoiceData.to.address || 'Client Address', 110, yPosition);
    
    yPosition += 5;
    pdf.text(invoiceData.from.city, 20, yPosition);
    pdf.text(invoiceData.to.city || 'Client City', 110, yPosition);
    
    yPosition += 5;
    pdf.text(invoiceData.from.email, 20, yPosition);
    pdf.text(invoiceData.to.email || 'client@email.com', 110, yPosition);
    
    yPosition += 5;
    pdf.text(invoiceData.from.phone, 20, yPosition);
    pdf.text(invoiceData.to.phone || 'Client Phone', 110, yPosition);

    yPosition += 20;

    // Table header
    pdf.setFillColor(243, 244, 246);
    pdf.rect(20, yPosition, 170, 10, 'F');
    pdf.setFontSize(12);
    pdf.setTextColor(0, 0, 0);
    pdf.text('Description', 22, yPosition + 7);
    pdf.text('Qty', 120, yPosition + 7);
    pdf.text('Price', 140, yPosition + 7);
    pdf.text('Amount', 170, yPosition + 7, { align: 'right' });

    yPosition += 12;

    // Items
    pdf.setFontSize(10);
    invoiceData.items.forEach((item) => {
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.text(item.description || 'Item description', 22, yPosition + 5);
      pdf.text(item.quantity.toString(), 120, yPosition + 5);
      pdf.text(`$${item.price.toFixed(2)}`, 140, yPosition + 5);
      pdf.text(`$${item.amount.toFixed(2)}`, 170, yPosition + 5, { align: 'right' });
      yPosition += 8;
    });

    yPosition += 10;

    // Totals
    pdf.text(`Subtotal: $${subtotal.toFixed(2)}`, 140, yPosition, { align: 'right' });
    yPosition += 6;
    pdf.text(`Tax (${invoiceData.taxRate}%): $${taxAmount.toFixed(2)}`, 140, yPosition, { align: 'right' });
    yPosition += 6;
    pdf.setFontSize(12);
    pdf.setFont(undefined, 'bold');
    pdf.text(`Total: $${total.toFixed(2)}`, 140, yPosition, { align: 'right' });

    // Notes
    if (invoiceData.notes) {
      yPosition += 20;
      pdf.setFont(undefined, 'normal');
      pdf.setFontSize(11);
      pdf.text('Notes:', 20, yPosition);
      pdf.text(invoiceData.notes, 20, yPosition + 6);
    }

    // Terms
   // yPosition += 20;
   // pdf.setFontSize(9);
   // pdf.setTextColor(75, 85, 99);
   // pdf.text(invoiceData.terms, 20, yPosition);

    pdf.save(`invoice-${invoiceData.invoiceNumber}.pdf`);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Preview</h2>
        <button
          onClick={generatePDF}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          <Download size={16} />
          Download PDF
        </button>
      </div>

      {/* Keep the same preview HTML as before */}
      <div className="bg-white p-8 border border-gray-200">
        {/* ... same preview content as previous solution ... */}
      </div>
    </div>
  );
}