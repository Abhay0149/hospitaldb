"use client";

import { useEffect, useState } from "react";

interface ReceptionistData {
  E_ID: number;
  Name: string | null;
  Salary: number | null;
  Sex: string | null;
}

export default function ReceptionistPage() {
  const [data, setData] = useState<ReceptionistData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/receptionist");
        if (!response.ok) throw new Error("Failed to fetch receptionist data");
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
      <h1 className="text-2xl font-bold mb-4">Receptionist Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Employee ID</th>
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Salary</th>
            <th className="border border-gray-300 p-2">Sex</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.E_ID} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.E_ID}</td>
              <td className="border border-gray-300 p-2">{row.Name ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">
                {row.Salary !== null && typeof row.Salary === "number"
                  ? `$${row.Salary.toFixed(2)}`
                  : "N/A"}
              </td>
              <td className="border border-gray-300 p-2">{row.Sex ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}