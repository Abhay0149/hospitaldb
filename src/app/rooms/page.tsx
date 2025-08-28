"use client";

import { useEffect, useState } from "react";

interface RoomsData {
  R_ID: number;
  Type: string | null;
  Capacity: number | null;
  Availability: number | null; // tinyint(1) typically maps to 0 or 1, but nullable
}

export default function RoomsPage() {
  const [data, setData] = useState<RoomsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/rooms");
        if (!response.ok) throw new Error("Failed to fetch rooms data");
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
      <h1 className="text-2xl font-bold mb-4">Rooms Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Room ID</th>
            <th className="border border-gray-300 p-2">Type</th>
            <th className="border border-gray-300 p-2">Capacity</th>
            <th className="border border-gray-300 p-2">Availability</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.R_ID} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.R_ID}</td>
              <td className="border border-gray-300 p-2">{row.Type ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Capacity ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">
                {row.Availability !== null ? (row.Availability ? "Yes" : "No") : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}