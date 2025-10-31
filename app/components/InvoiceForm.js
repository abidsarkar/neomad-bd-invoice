import { Plus, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function InvoiceForm({
  invoiceData,
  updateInvoiceData,
  updateItem,
  addItem,
  removeItem,
  subtotal,
  total,
  itemsData
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [activeSuggestions, setActiveSuggestions] = useState({});
  const descriptionRefs = useRef({});

  const handleDescriptionChange = (itemId, value) => {
    updateItem(itemId, 'description', value);

    // Show suggestions based on input
    if (value.length > 1) {
      const filtered = itemsData.filter(item =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setActiveSuggestions(prev => ({
        ...prev,
        [itemId]: filtered.slice(0, 5) // Show top 5 suggestions
      }));
    } else {
      setActiveSuggestions(prev => ({
        ...prev,
        [itemId]: []
      }));
    }
  };

  const handleSuggestionClick = (itemId, suggestion) => {
    updateItem(itemId, 'description', suggestion.name);
    updateItem(itemId, 'price', suggestion.price);
    setActiveSuggestions(prev => ({
      ...prev,
      [itemId]: []
    }));
  };

  const handleClickOutside = (event) => {
    Object.keys(descriptionRefs.current).forEach(itemId => {
      const ref = descriptionRefs.current[itemId];
      if (ref && !ref.contains(event.target)) {
        setActiveSuggestions(prev => ({
          ...prev,
          [itemId]: []
        }));
      }
    });
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-black">Invoice Details</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Invoice Number
          </label>
          <input
            type="text"
            value={invoiceData.invoiceNumber}
            onChange={(e) => updateInvoiceData('invoiceNumber', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            placeholder="INV-001"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Date
          </label>
          <input
            type="date"
            value={invoiceData.date}
            onChange={(e) => updateInvoiceData('date', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          />
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-medium mb-3 text-black">Your Company Info</h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Company Name"
            value={invoiceData.from.name}
            onChange={(e) => updateInvoiceData('from', {...invoiceData.from, name: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          />
          <textarea
            placeholder="Company Address"
            value={invoiceData.from.address}
            onChange={(e) => updateInvoiceData('from', {...invoiceData.from, address: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            rows="2"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="email"
              placeholder="Company Email"
              value={invoiceData.from.email}
              onChange={(e) => updateInvoiceData('from', {...invoiceData.from, email: e.target.value})}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
            <input
              type="text"
              placeholder="Company Phone"
              value={invoiceData.from.phone}
              onChange={(e) => updateInvoiceData('from', {...invoiceData.from, phone: e.target.value})}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-medium mb-3 text-black">Bill To</h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Client Name"
            value={invoiceData.to.name}
            onChange={(e) => updateInvoiceData('to', {...invoiceData.to, name: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          />
          <textarea
            placeholder="Client Address"
            value={invoiceData.to.address}
            onChange={(e) => updateInvoiceData('to', {...invoiceData.to, address: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            rows="2"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="email"
              placeholder="Client Email"
              value={invoiceData.to.email}
              onChange={(e) => updateInvoiceData('to', {...invoiceData.to, email: e.target.value})}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
            <input
              type="text"
              placeholder="Client Phone"
              value={invoiceData.to.phone}
              onChange={(e) => updateInvoiceData('to', {...invoiceData.to, phone: e.target.value})}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-medium mb-3 text-black">Items</h3>
        {invoiceData.items.map((item) => (
          <div key={item.id} className="flex gap-2 mb-3 items-start">
            <div className="flex-1 relative" ref={el => descriptionRefs.current[item.id] = el}>
              <input
                type="text"
                placeholder="Type item name or select from list"
                value={item.description}
                onChange={(e) => handleDescriptionChange(item.id, e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
              />
              {activeSuggestions[item.id] && activeSuggestions[item.id].length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                  {activeSuggestions[item.id].map((suggestion, index) => (
                    <div
                      key={index}
                      className="px-3 py-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      onClick={() => handleSuggestionClick(item.id, suggestion)}
                    >
                      <div className="font-medium text-black">{suggestion.name}</div>
                      <div className="text-sm text-green-600">${suggestion.price.toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input
              type="number"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
              className="w-20 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
              min="1"
            />
            <input
              type="number"
              placeholder="Price"
              value={item.price}
              onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
              className="w-24 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
              min="0"
              step="0.01"
            />
            <span className="w-20 p-2 text-sm text-black">${item.amount.toFixed(2)}</span>
            <button
              onClick={() => removeItem(item.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors border border-red-200"
              disabled={invoiceData.items.length === 1}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        
        <button
          onClick={addItem}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors border border-blue-200 px-3 py-2 rounded-md hover:bg-blue-50"
        >
          <Plus size={16} />
          Add Item
        </button>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-black mb-1">
          Notes (Optional)
        </label>
        <textarea
          value={invoiceData.notes}
          onChange={(e) => updateInvoiceData('notes', e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          rows="3"
          placeholder="Any additional notes..."
        />
      </div>

      <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between">
          <span className="text-black font-medium">Subtotal:</span>
          <span className="font-bold text-black">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between border-t border-gray-300 pt-2">
          <span className="font-bold text-lg text-black">Total:</span>
          <span className="font-bold text-lg text-black">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}