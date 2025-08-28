"use client";

import { useEffect, useState } from "react";

interface HasData {
  P_ID: number;
  Report_ID: number;
}

export default function HasPage() {
  const [data, setData] = useState<HasData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/has");
        if (!response.ok) throw new Error("Failed to fetch has data");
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
      <h1 className="text-2xl font-bold mb-4">Has Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Patient ID</th>
            <th className="border border-gray-300 p-2">Report ID</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.P_ID}</td>
              <td className="border border-gray-300 p-2">{row.Report_ID}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}