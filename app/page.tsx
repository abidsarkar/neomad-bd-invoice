"use client";
import { useState, useEffect } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";
import Image from "next/image";

export default function Home() {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "INV-001",
    date: new Date().toISOString().split("T")[0],
    dueDate: "",
    from: {
      name: "Neomad BD",
      address: "Your Company Address",
      email: "contact@neomad-bd.com",
      phone: "+880 XXXX-XXXXXX",
    },
    to: {
      name: "",
      address: "",
      email: "",
      phone: "",
    },
    items: [{ id: 1, description: "", quantity: 1, price: 0, amount: 0 }],
    notes: "",
    terms: "Payment due within 15 days",
  });

  const [itemsData, setItemsData] = useState([]);

  // Load CSV data on component mount
  useEffect(() => {
    const loadCSVData = async () => {
      try {
        const response = await fetch("/items.csv");
        const csvText = await response.text();
        const lines = csvText.split("\n");
        const items = [];

        // Skip header row and process data
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (line) {
            const [name, price] = line.split(",");
            if (name && price) {
              items.push({
                name: name.trim(),
                price: parseFloat(price.trim()),
              });
            }
          }
        }

        setItemsData(items);
      } catch (error) {
        console.error("Error loading CSV file:", error);
      }
    };

    loadCSVData();
  }, []);

  const updateInvoiceData = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateItem = (id, field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
              amount:
                field === "quantity" || field === "price"
                  ? field === "quantity"
                    ? value * item.price
                    : item.quantity * value
                  : item.amount,
            }
          : item
      ),
    }));
  };

  const addItem = () => {
    setInvoiceData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: Date.now(),
          description: "",
          quantity: 1,
          price: 0,
          amount: 0,
        },
      ],
    }));
  };

  const removeItem = (id) => {
    if (invoiceData.items.length > 1) {
      setInvoiceData((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      }));
    }
  };

  const subtotal = invoiceData.items.reduce(
    (sum, item) => sum + item.amount,
    0
  );
  const total = subtotal;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Round Logo */}
        <div className="flex flex-row items-center justify-between mb-8">
          <div className="w-24 h-24 rounded-full bg-white shadow-lg border-4 border-white overflow-hidden mb-4">
            <Image
              src="/Gemini_Generated_Image_jfoc08jfoc08jfoc.png"
              alt="Neomad BD Logo"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-black">Invoice Generator</h1>
            <p className="text-gray-600 mt-2">
              Create professional invoices easily
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InvoiceForm
            invoiceData={invoiceData}
            updateInvoiceData={updateInvoiceData}
            updateItem={updateItem}
            addItem={addItem}
            removeItem={removeItem}
            subtotal={subtotal}
            total={total}
            itemsData={itemsData}
          />

          <InvoicePreview
            invoiceData={invoiceData}
            subtotal={subtotal}
            total={total}
          />
        </div>
      </div>
    </div>
  );
}
