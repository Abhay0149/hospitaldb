"use client";

import { useEffect, useState } from "react";

interface PatientData {
  P_ID: number;
  Name: string | null;
  Age: number | null;
  Gender: string | null;
  DOB: string | null; // Date from MySQL comes as string in JSON
  Mob_No: string | null;
}

export default function PatientPage() {
  const [data, setData] = useState<PatientData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/patient");
        if (!response.ok) throw new Error("Failed to fetch patient data");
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
      <h1 className="text-2xl font-bold mb-4">Patient Data</h1>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Patient ID</th>
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Age</th>
            <th className="border border-gray-300 p-2">Gender</th>
            <th className="border border-gray-300 p-2">Date of Birth</th>
            <th className="border border-gray-300 p-2">Mobile No</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.P_ID} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{row.P_ID}</td>
              <td className="border border-gray-300 p-2">{row.Name ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Age ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Gender ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.DOB ?? "N/A"}</td>
              <td className="border border-gray-300 p-2">{row.Mob_No ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}