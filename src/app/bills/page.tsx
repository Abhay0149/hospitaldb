"use client";

import { useEffect, useState } from "react";

interface BillsData {
  B_ID: number;
  P_ID: number | null;
  Amount: number | null;
}

export default function BillsPage() {
  const [data, setData] = useState<BillsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/bills");
        if (!response.ok) throw new Error("Failed to fetch bills data");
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="alert alert-error shadow-lg max-w-md">
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current flex-shrink-0 h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Error: {error}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-primary">Bills Data</h1>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full shadow-lg rounded-lg">
          <thead>
            <tr className="bg-base-200 text-base-content">
              <th className="text-left p-4">Bill ID</th>
              <th className="text-left p-4">Patient ID</th>
              <th className="text-left p-4">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.B_ID} className="hover">
                <td className="p-4">{row.B_ID}</td>
                <td className="p-4">{row.P_ID ?? "N/A"}</td>
                <td className="p-4">
                  {row.Amount !== null && typeof row.Amount === "number" ? (
                    <span className="badge badge-success badge-lg">
                      ${row.Amount.toFixed(2)}
                    </span>
                  ) : (
                    <span className="badge badge-ghost">N/A</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}