"use client";

import { useEffect, useState } from "react";

interface TestReportData {
  Report_ID: number;
  P_ID: number | null;
  R_ID: number | null;
  Test_Type: string | null;
  Result: string | null;
}

export default function TestReportPage() {
  const [data, setData] = useState<TestReportData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/test_report");
        if (!response.ok) throw new Error("Failed to fetch test_report data");
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Test Report Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Report ID</th>
            <th className="border border-gray-300 p-2">Patient ID</th>
            <th className="border border-gray-300 p-2">Room ID</th>
            <th className="border border-gray-300 p-2">Test Type</th>
            <th className="border border-gray-300 p-2">Result</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.Report_ID} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.Report_ID}</td>
              <td className="border border-gray-300 p-2">{row.P_ID ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.R_ID ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Test_Type ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Result ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}