import React from 'react';
import { Chart } from 'react-google-charts';
import { FileText, Users, History, Settings } from 'lucide-react';
import { useSOPStore } from '../store/sopStore';
import { SOPList } from './SOPList';

export const Dashboard = () => {
  const { sops } = useSOPStore();

  const stats = [
    { title: 'Total SOPs', value: sops.length, icon: FileText },
    { title: 'Published', value: sops.filter(s => s.status === 'published').length, icon: Users },
    { title: 'Drafts', value: sops.filter(s => s.status === 'draft').length, icon: History },
    { title: 'Archived', value: sops.filter(s => s.status === 'archived').length, icon: Settings },
  ];

  const statusData = [
    ['Status', 'Count'],
    ['Published', sops.filter(s => s.status === 'published').length],
    ['Draft', sops.filter(s => s.status === 'draft').length],
    ['Archived', sops.filter(s => s.status === 'archived').length],
  ];

  const categoryData = [
    ['Category', 'SOPs'],
    ['Customer Service', 8],
    ['Sales', 5],
    ['Marketing', 4],
    ['Operations', 6],
    ['HR', 3],
    ['IT', 7],
  ];

  const timelineData = [
    ['Month', 'Created', 'Updated'],
    ['Jan', 4, 6],
    ['Feb', 5, 8],
    ['Mar', 7, 10],
    ['Apr', 6, 9],
    ['May', 8, 12],
    ['Jun', 10, 15],
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-serif">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="stat bg-base-200 rounded-lg p-4 border border-base-300">
            <div className="stat-figure text-primary">
              <stat.icon className="h-8 w-8" />
            </div>
            <div className="stat-title font-serif">{stat.title}</div>
            <div className="stat-value text-primary font-serif">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-base-200 rounded-lg p-6 border border-base-300">
          <h2 className="text-xl font-semibold font-serif mb-4">SOP Status Distribution</h2>
          <Chart
            chartType="PieChart"
            data={statusData}
            options={{
              backgroundColor: 'transparent',
              colors: ['#4CAF50', '#FFC107', '#9E9E9E'],
              legend: { position: 'bottom', textStyle: { fontFamily: 'Space Mono' } },
              pieHole: 0.4,
              chartArea: { width: '100%', height: '80%' },
            }}
            width="100%"
            height="300px"
          />
        </div>

        <div className="bg-base-200 rounded-lg p-6 border border-base-300">
          <h2 className="text-xl font-semibold font-serif mb-4">SOPs by Category</h2>
          <Chart
            chartType="BarChart"
            data={categoryData}
            options={{
              backgroundColor: 'transparent',
              colors: ['#3B82F6'],
              legend: { position: 'none' },
              hAxis: { textStyle: { fontFamily: 'Space Mono' } },
              vAxis: { textStyle: { fontFamily: 'Space Mono' } },
              chartArea: { width: '80%', height: '80%' },
            }}
            width="100%"
            height="300px"
          />
        </div>
      </div>

      <div className="bg-base-200 rounded-lg p-6 border border-base-300 mb-8">
        <h2 className="text-xl font-semibold font-serif mb-4">SOP Activity Timeline</h2>
        <Chart
          chartType="LineChart"
          data={timelineData}
          options={{
            backgroundColor: 'transparent',
            colors: ['#3B82F6', '#10B981'],
            legend: { position: 'bottom', textStyle: { fontFamily: 'Space Mono' } },
            hAxis: { textStyle: { fontFamily: 'Space Mono' } },
            vAxis: { textStyle: { fontFamily: 'Space Mono' } },
            chartArea: { width: '90%', height: '70%' },
            curveType: 'function',
          }}
          width="100%"
          height="400px"
        />
      </div>

      <div className="bg-base-200 rounded-lg p-6 border border-base-300">
        <h2 className="text-xl font-semibold font-serif mb-4">Recent SOPs</h2>
        <SOPList />
      </div>
    </div>
  );
};