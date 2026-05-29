import React, { useState } from 'react';
import { Send, Percent, Tag } from 'lucide-react';

const BillSummary = ({ items, onSendToWhatsApp }) => {
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState('percentage');
  const [tax, setTax] = useState(18);
  const [customerPhone, setCustomerPhone] = useState('');

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateDiscountAmount = () => {
    const subtotal = calculateSubtotal();
    if (discountType === 'percentage') {
      return (subtotal * discount) / 100;
    } else {
      return discount;
    }
  };

  const calculateTaxableAmount = () => {
    return calculateSubtotal() - calculateDiscountAmount();
  };

  const calculateTaxAmount = () => {
    return (calculateTaxableAmount() * tax) / 100;
  };

  const calculateTotal = () => {
    return calculateTaxableAmount() + calculateTaxAmount();
  };

  const generateBillText = () => {
    let billText = "=".repeat(40) + "\n";
    billText += "*MATERIAL ESTIMATOR BILL*\n";
    billText += "=".repeat(40) + "\n\n";
    
    billText += "*ITEM DETAILS:*\n";
    billText += "-".repeat(40) + "\n";
    
    items.forEach((item, index) => {
      billText += `\n${index + 1}. *${item.name}*\n`;
      billText += `   Brand: ${item.brand.name}\n`;
      billText += `   Quantity: ${item.quantity}\n`;
      billText += `   Rate: Rs. ${item.price.toFixed(2)}\n`;
      billText += `   Total: Rs. ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    billText += "\n" + "=".repeat(40) + "\n";
    billText += "*BILL SUMMARY:*\n";
    billText += "-".repeat(40) + "\n";
    billText += `Subtotal: Rs. ${calculateSubtotal().toFixed(2)}\n`;
    
    const discountText = discountType === 'percentage' ? `${discount}%` : `Rs. ${discount}`;
    billText += `Discount (${discountText}): -Rs. ${calculateDiscountAmount().toFixed(2)}\n`;
    
    billText += `Taxable Amount: Rs. ${calculateTaxableAmount().toFixed(2)}\n`;
    billText += `GST (${tax}%): Rs. ${calculateTaxAmount().toFixed(2)}\n`;
    billText += "-".repeat(40) + "\n";
    billText += `*TOTAL AMOUNT: Rs. ${calculateTotal().toFixed(2)}*\n`;
    billText += "=".repeat(40) + "\n";
    billText += "\n*Thank you for your business!*\n";
    billText += "*For any queries, please contact us.*";
    
    return encodeURIComponent(billText);
  };

  const handleSendToWhatsApp = () => {
    // Validate phone number
    if (!customerPhone) {
      alert('Please enter customer WhatsApp number');
      return;
    }
    
    // Remove any non-digit characters and ensure it starts with country code
    let phoneNumber = customerPhone.replace(/\D/g, '');
    if (phoneNumber.startsWith('0')) {
      phoneNumber = phoneNumber.substring(1);
    }
    if (!phoneNumber.startsWith('91') && phoneNumber.length === 10) {
      phoneNumber = '91' + phoneNumber;
    }
    
    const billText = generateBillText();
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${billText}`;
    window.open(whatsappUrl, '_blank');
    if (onSendToWhatsApp) onSendToWhatsApp();
  };

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500 text-center">No items added yet. Add some materials to see the bill summary.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Bill Summary</h3>
      
      {/* Customer WhatsApp Number */}
      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Customer WhatsApp Number
        </label>
        <input
          type="tel"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          placeholder="Enter 10-digit mobile number"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      {/* Discount Section */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center mb-3">
          <Tag size={18} className="text-green-600 mr-2" />
          <span className="font-semibold text-gray-700">Discount</span>
        </div>
        <div className="flex space-x-4 mb-3">
          <label className="flex items-center">
            <input
              type="radio"
              value="percentage"
              checked={discountType === 'percentage'}
              onChange={(e) => setDiscountType(e.target.value)}
              className="mr-2"
            />
            Percentage (%)
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="flat"
              checked={discountType === 'flat'}
              onChange={(e) => setDiscountType(e.target.value)}
              className="mr-2"
            />
            Flat Amount (Rs.)
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Percent size={16} className="text-gray-500" />
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
            placeholder={discountType === 'percentage' ? "Discount %" : "Discount Amount"}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tax Section */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center mb-3">
          <Percent size={18} className="text-blue-600 mr-2" />
          <span className="font-semibold text-gray-700">Tax (GST)</span>
        </div>
        <input
          type="number"
          value={tax}
          onChange={(e) => setTax(parseFloat(e.target.value) || 0)}
          placeholder="GST %"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Calculations */}
      <div className="space-y-2 text-gray-700">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span className="font-semibold">Rs. {calculateSubtotal().toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-red-600">
          <span>Discount:</span>
          <span>-Rs. {calculateDiscountAmount().toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Taxable Amount:</span>
          <span>Rs. {calculateTaxableAmount().toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>GST ({tax}%):</span>
          <span>Rs. {calculateTaxAmount().toFixed(2)}</span>
        </div>
        <div className="border-t-2 border-gray-300 pt-2 mt-2">
          <div className="flex justify-between text-xl font-bold text-gray-900">
            <span>Total:</span>
            <span className="text-green-600">Rs. {calculateTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <button
        onClick={handleSendToWhatsApp}
        className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
      >
        <Send size={20} />
        <span>Send Bill to WhatsApp</span>
      </button>
    </div>
  );
};

export default BillSummary;