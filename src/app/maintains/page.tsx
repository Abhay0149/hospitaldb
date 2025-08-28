"use client";

import { useEffect, useState } from "react";

interface MaintainsData {
  E_ID: number;
  Record_No: number;
}

export default function MaintainsPage() {
  const [data, setData] = useState<MaintainsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/maintains");
        if (!response.ok) throw new Error("Failed to fetch maintains data");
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
      <h1 className="text-2xl font-bold mb-4">Maintains Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg--100">
            <th className="border border-gray-300 p-2">Employee ID</th>
            <th className="border border-gray-300 p-2">Record No</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-green-300-50">
              <td className="border border-gray-300 p-2">{row.E_ID}</td>
              <td className="border border-gray-300 p-2">{row.Record_No}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}