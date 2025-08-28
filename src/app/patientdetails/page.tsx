"use client";

import { useEffect, useState } from "react";

interface PatientDetailsData {
  Name: string | null;
  Age: number | null;
  Gender: string | null;
}

export default function PatientDetailsPage() {
  const [data, setData] = useState<PatientDetailsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/patientdetails");
        if (!response.ok) throw new Error("Failed to fetch patientdetails data");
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
      <h1 className="text-2xl font-bold mb-4">Patient Details Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Age</th>
            <th className="border border-gray-300 p-2">Gender</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.Name ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Age ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Gender ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}