"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface QueryResult {
  [key: string]: any; // Dynamic columns, so we use a flexible type
}

export default function CustomQueryPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<QueryResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/custom-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to execute query");
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const runPredefinedQuery = async (predefinedQuery: string) => {
    setQuery(predefinedQuery);
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/custom-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: predefinedQuery }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to execute query");
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Custom Query Runner</h1>

      {/* Query Input Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <textarea
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your MySQL query here (e.g., SELECT * FROM patient)"
          disabled={loading}
        />
        <button
          type="submit"
          className={`mt-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Running..." : "Run Query"}
        </button>
      </form>

      {/* Predefined Query Buttons */}
      <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        <button
          onClick={() => runPredefinedQuery("Select * from patient;")}
          className={`px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Print All Patients
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT GetDoctorDept(1) AS Department")}
          className={`px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Get Doctor Dept (1)
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM PatientSummary")}
          className={`px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Patient Summary
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM doctor LIMIT 5")}
          className={`px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Top 5 Doctors
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM patient WHERE Age > 30")}
          className={`px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Patients Over 30
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM bills WHERE Amount > 10000")}
          className={`px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          High Bills ({">"}10k)
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM rooms WHERE Availability = 1")}
          className={`px-4 py-2 bg-cyan-500 text-white rounded-md hover:bg-cyan-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Available Rooms
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT E_ID, Name, Salary FROM employee WHERE Salary > 50000")}
          className={`px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          High Paid Employees
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT P_ID, Name FROM patient WHERE Gender = 'Female'")}
          className={`px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Female Patients
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM test_report WHERE Result = 'Positive'")}
          className={`px-4 py-2 bg-rose-500 text-white rounded-md hover:bg-rose-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Positive Test Reports
        </button>
        {/* New PL/SQL-like Buttons */}
        <button
          onClick={() =>
            runPredefinedQuery(
              "SET @total_bills = (SELECT SUM(Amount) FROM bills); SELECT @total_bills AS TotalBills;"
            )
          }
          className={`px-4 py-2 bg-lime-500 text-white rounded-md hover:bg-lime-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Sets (Total Bills)
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT GetDoctorDept(2) AS Department")}
          className={`px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Function (Dept E_ID 2)
        </button>
        <button
          onClick={() =>
            runPredefinedQuery(
              "DELIMITER // " +
              "CREATE PROCEDURE CheckBill() " +
              "BEGIN " +
              "DECLARE bill_count INT; " +
              "SET bill_count = (SELECT COUNT(*) FROM bills WHERE Amount IS NULL); " +
              "IF bill_count > 0 THEN " +
              "SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error: Null amounts found in bills'; " +
              "ELSE " +
              "SELECT 'All bills have amounts' AS Status; " +
              "END IF; " +
              "END // " +
              "DELIMITER ; " +
              "CALL CheckBill(); " +
              "DROP PROCEDURE CheckBill;"
            )
          }
          className={`px-4 py-2 bg-violet-500 text-white rounded-md hover:bg-violet-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Exception Handling
        </button>
        <button
          onClick={() => runPredefinedQuery("SELECT * FROM PatientSummary LIMIT 5")}
          className={`px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          View (PatientSummary)
        </button>
        <button
          onClick={() =>
            runPredefinedQuery(
              "DELIMITER // " +
              "CREATE PROCEDURE GetPatientCursor() " +
              "BEGIN " +
              "DECLARE done INT DEFAULT FALSE; " +
              "DECLARE p_id INT; " +
              "DECLARE p_name VARCHAR(255); " +
              "DECLARE cur CURSOR FOR SELECT P_ID, Name FROM patient LIMIT 3; " +
              "DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE; " +
              "CREATE TEMPORARY TABLE IF NOT EXISTS temp_patients (id INT, name VARCHAR(255)); " +
              "OPEN cur; " +
              "read_loop: LOOP " +
              "FETCH cur INTO p_id, p_name; " +
              "IF done THEN LEAVE read_loop; END IF; " +
              "INSERT INTO temp_patients VALUES (p_id, p_name); " +
              "END LOOP; " +
              "CLOSE cur; " +
              "SELECT * FROM temp_patients; " +
              "DROP TABLE temp_patients; " +
              "END // " +
              "DELIMITER ; " +
              "CALL GetPatientCursor(); " +
              "DROP PROCEDURE GetPatientCursor;"
            )
          }
          className={`px-4 py-2 bg-fuchsia-500 text-white rounded-md hover:bg-fuchsia-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Cursor (Patients)
        </button>
        <button
          onClick={() =>
            runPredefinedQuery(
              "CREATE TRIGGER bill_insert_log " +
              "AFTER INSERT ON bills " +
              "FOR EACH ROW " +
              "BEGIN " +
              "INSERT INTO bill_log (B_ID, Amount, LogTime) " +
              "VALUES (NEW.B_ID, NEW.Amount, NOW()); " +
              "END; " +
              "INSERT INTO bills (B_ID, P_ID, Amount) VALUES (9999, 1, 5000); " +
              "SELECT * FROM bill_log WHERE B_ID = 9999;"
            )
          }
          className={`px-4 py-2 bg-sky-500 text-white rounded-md hover:bg-sky-600 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Trigger (Bill Log)
        </button>
        <button
          onClick={() =>
            runPredefinedQuery(
              "SELECT P_ID, Name FROM patient " +
              "WHERE P_ID IN (SELECT P_ID FROM bills WHERE Amount > 5000)"
            )
          }
          className={`px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Nested Query
        </button>
        <button
          onClick={() =>
            runPredefinedQuery(
              "SELECT p.P_ID, p.Name, b.Amount " +
              "FROM patient p " +
              "INNER JOIN bills b ON p.P_ID = b.P_ID " +
              "LIMIT 5"
            )
          }
          className={`px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          Joins (Patient-Bills)
        </button>
      </div>

      {/* Navigation Buttons for All Routes */}
      <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        <button
          onClick={() => router.push("/assigned")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Assigned
        </button>
        <button
          onClick={() => router.push("/bills")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Bills
        </button>
        <button
          onClick={() => router.push("/consults")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Consults
        </button>
        <button
          onClick={() => router.push("/doctor")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Doctor
        </button>
        <button
          onClick={() => router.push("/employee")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Employee
        </button>
        <button
          onClick={() => router.push("/governs")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Governs
        </button>
        <button
          onClick={() => router.push("/has")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Has
        </button>
        <button
          onClick={() => router.push("/maintains")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Maintains
        </button>
        <button
          onClick={() => router.push("/nurse")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Nurse
        </button>
        <button
          onClick={() => router.push("/patient")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Patient
        </button>
        <button
          onClick={() => router.push("/patientdetails")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Patient Details
        </button>
        <button
          onClick={() => router.push("/pays")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Pays
        </button>
        <button
          onClick={() => router.push("/receptionist")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Receptionist
        </button>
        <button
          onClick={() => router.push("/records")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Records
        </button>
        <button
          onClick={() => router.push("/rooms")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Rooms
        </button>
        <button
          onClick={() => router.push("/test_report")}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
        >
          Test Report
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Results Table */}
      {results && results.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-blue-400">
                {Object.keys(results[0]).map((column) => (
                  <th key={column} className="border border-gray-300 p-2">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((row, index) => (
                <tr key={index} className="hover:bg-green-400">
                  {Object.values(row).map((value, i) => (
                    <td key={i} className="border border-gray-300 p-2">
                      {value !== null ? value.toString() : "N/A"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {results && results.length === 0 && (
        <p className="text-gray-500">No results returned from the query.</p>
      )}
    </div>
  );
}