import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./components/Footer";
function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "cityLight"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="bg-base-200 min-h-screen flex flex-col transition-colors duration-300">

      <div className="bg-primary text-white text-center p-5 shadow-lg">
        <h1 className="text-3xl font-bold">CityCare</h1>
        <p className="opacity-90">Civic Complaint Management System</p>

        <button
          onClick={() => setTheme(theme === "cityLight" ? "cityDark" : "cityLight")}
          className="btn btn-xs btn-outline btn-white mt-2"
        >
          Toggle Theme
        </button>
      </div>

      {/* Main Section */}
      <div className="p-6 flex-grow">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-base-100 p-4 rounded-xl shadow-md border border-base-300">
            <h2 className="font-semibold">Total Complaints</h2>
            <p className="text-2xl text-primary font-bold">25</p>
          </div>

          <div className="bg-base-100 p-4 rounded-xl shadow-md border border-base-300">
            <h2 className="font-semibold">Pending</h2>
            <p className="text-2xl text-warning font-bold">10</p>
          </div>

          <div className="bg-base-100 p-4 rounded-xl shadow-md border border-base-300">
            <h2 className="font-semibold">Resolved</h2>
            <p className="text-2xl text-success font-bold">15</p>
          </div>
        </div>

        {/* Submit Complaint */}
        <div className="bg-base-100 p-5 rounded-xl shadow-md mb-6 border border-base-300">
          <h2 className="text-xl font-semibold mb-3">Submit Complaint</h2>
          <input
            type="text"
            placeholder="Enter problem..."
            className="input input-bordered w-full mb-3 bg-base-200"
          />
          <button className="btn btn-primary">
            Submit
          </button>
        </div>

        {/* Complaint List */}
        <div className="bg-base-100 p-5 rounded-xl shadow-md border border-base-300">
          <h2 className="text-xl font-semibold mb-4">Recent Complaints</h2>
          <div className="border-b border-base-300 py-2">
            <p className="font-medium">Road damage in Sylhet</p>
            <span className="badge badge-warning">Pending</span>
          </div>
          <div className="py-2">
            <p className="font-medium">Water supply issue</p>
            <span className="badge badge-success">Resolved</span>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default App;