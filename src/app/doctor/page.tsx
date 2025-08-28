"use client";

import { useEffect, useState } from "react";

interface DoctorData {
  E_ID: number;
  Name: string | null;
  Mob_No: string | null;
  Address: string | null;
  State: string | null;
  City: string | null;
  Pin_No: string | null;
  Dept: string | null;
  Qualification: string | null;
}

export default function DoctorPage() {
  const [data, setData] = useState<DoctorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/doctor");
        if (!response.ok) throw new Error("Failed to fetch doctor data");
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
      <h1 className="text-2xl font-bold mb-4">Doctor Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Employee ID</th>
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Mobile No</th>
            <th className="border border-gray-300 p-2">Address</th>
            <th className="border border-gray-300 p-2">State</th>
            <th className="border border-gray-300 p-2">City</th>
            <th className="border border-gray-300 p-2">Pin No</th>
            <th className="border border-gray-300 p-2">Department</th>
            <th className="border border-gray-300 p-2">Qualification</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.E_ID} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.E_ID}</td>
              <td className="border border-gray-300 p-2">{row.Name ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Mob_No ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Address ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.State ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.City ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Pin_No ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Dept ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Qualification ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}