import React, { useState } from 'react';

const Dashboard = ({ stats, motivation }) => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">Ado-Di Study Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.widgets?.map((w, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-md border-l-4 border-indigo-500">
            <p className="text-sm text-gray-500">{w.title}</p>
            <p className="text-2xl font-bold">{w.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-200 mb-8">
        <h2 className="text-xl font-semibold text-indigo-800 mb-2">Motivation Boost</h2>
        <p className="italic text-gray-700">"{motivation?.message}"</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-4">Study Insights (Pandas Export)</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Date</th>
              <th className="py-2">Hours</th>
              <th className="py-2">Tasks</th>
            </tr>
          </thead>
          <tbody>
            {stats.chartData?.map((d, i) => (
              <tr key={i} className="border-b">
                <td className="py-2">{d.date}</td>
                <td className="py-2">{d.hours}</td>
                <td className="py-2">{d.tasks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
