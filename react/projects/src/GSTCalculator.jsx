import { useState } from "react";

function GSTCalculator() {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [type, setType] = useState("add");

  const calculateGST = () => {
    const price = parseFloat(amount);

    if (isNaN(price)) {
      return {
        gst: 0,
        total: 0,
        original: 0,
      };
    }

    if (type === "add") {
      const gst = (price * gstRate) / 100;
      return {
        gst,
        total: price + gst,
        original: price,
      };
    } else {
      const original = price / (1 + gstRate / 100);
      const gst = price - original;

      return {
        gst,
        total: price,
        original,
      };
    }
  };

  const result = calculateGST();

  
  const resetForm = () => {
    setAmount("");
    setGstRate(18);
    setType("add");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          GST Calculator
        </h1>

        {/* Amount */}
        <div className="mb-4">
          <label className="font-semibold block mb-2">
            Amount
          </label>

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* GST Rate */}
        <div className="mb-4">
          <label className="font-semibold block mb-2">
            GST Rate
          </label>

          <select
            value={gstRate}
            onChange={(e) => setGstRate(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          >
            <option value={3}>3%</option>
            <option value={5}>5%</option>
            <option value={12}>12%</option>
            <option value={18}>18%</option>
            <option value={28}>28%</option>
          </select>
        </div>

        {/* Type */}
        <div className="mb-6">
          <label className="font-semibold block mb-2">
            Calculation Type
          </label>

          <div className="flex gap-5">

            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="add"
                checked={type === "add"}
                onChange={(e) => setType(e.target.value)}
              />
              Add GST
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="remove"
                checked={type === "remove"}
                onChange={(e) => setType(e.target.value)}
              />
              Remove GST
            </label>

          </div>
        </div>

        {/* Results */}

        <div className="bg-gray-50 rounded-lg p-4 space-y-3">

          <div className="flex justify-between">
            <span>Original Amount</span>
            <span>₹ {result.original.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>GST Amount</span>
            <span>₹ {result.gst.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-bold text-lg">
            <span>Total Amount</span>
            <span>₹ {result.total.toFixed(2)}</span>
          </div>

        </div>

        <button
          onClick={resetForm}
          className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg"
        >
          Reset
        </button>

      </div>
    </div>
  );
}

export default GSTCalculator;