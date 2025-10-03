import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Activity, Clock, Users, AlertTriangle } from "lucide-react";

const resolutionTimeData = [
  { month: 'Jan', avgTime: 45, target: 60 },
  { month: 'Feb', avgTime: 52, target: 60 },
  { month: 'Mar', avgTime: 38, target: 60 },
  { month: 'Apr', avgTime: 41, target: 60 },
  { month: 'May', avgTime: 35, target: 60 },
  { month: 'Jun', avgTime: 42, target: 60 },
  { month: 'Jul', avgTime: 39, target: 60 },
  { month: 'Aug', avgTime: 44, target: 60 },
  { month: 'Sep', avgTime: 36, target: 60 },
  { month: 'Oct', avgTime: 33, target: 60 }
];

const operationsData = [
  { day: 'Mon', read: 1240, write: 340, delete: 12 },
  { day: 'Tue', read: 1450, write: 280, delete: 8 },
  { day: 'Wed', read: 1180, write: 420, delete: 15 },
  { day: 'Thu', read: 1620, write: 380, delete: 6 },
  { day: 'Fri', read: 1320, write: 290, delete: 10 },
  { day: 'Sat', read: 890, write: 180, delete: 4 },
  { day: 'Sun', read: 750, write: 120, delete: 2 }
];

const moduleUsageData = [
  { name: 'Financial Management', value: 28, color: '#1E3A8A' },
  { name: 'CRM', value: 22, color: '#10B981' },
  { name: 'Farm Management', value: 18, color: '#60A5FA' },
  { name: 'Operations', value: 15, color: '#22C55E' },
  { name: 'Supply Chain', value: 10, color: '#EF4444' },
  { name: 'HR Management', value: 7, color: '#6B7280' }
];

const complianceData = [
  { month: 'Jan', compliance: 98.5, breaches: 3 },
  { month: 'Feb', compliance: 99.1, breaches: 2 },
  { month: 'Mar', compliance: 97.8, breaches: 5 },
  { month: 'Apr', compliance: 99.4, breaches: 1 },
  { month: 'May', compliance: 98.9, breaches: 2 },
  { month: 'Jun', compliance: 99.6, breaches: 1 },
  { month: 'Jul', compliance: 98.2, breaches: 4 },
  { month: 'Aug', compliance: 99.3, breaches: 1 },
  { month: 'Sep', compliance: 99.0, breaches: 2 },
  { month: 'Oct', compliance: 99.5, breaches: 1 }
];

export function PerformanceCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Average Resolution Time Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Average Customer Resolution Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={resolutionTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  `${value} min`, 
                  name === 'avgTime' ? 'Actual' : 'Target'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="avgTime" 
                stroke="#1E3A8A" 
                strokeWidth={2}
                dot={{ fill: '#1E3A8A', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#EF4444" 
                strokeDasharray="5 5"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Daily Operations Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Daily Operations Volume
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={operationsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="read" fill="#1E3A8A" name="Read" />
              <Bar dataKey="write" fill="#10B981" name="Write" />
              <Bar dataKey="delete" fill="#EF4444" name="Delete" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Module Usage Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Module Usage Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={moduleUsageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {moduleUsageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Data Access Compliance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Data Access Compliance Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[95, 100]} />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'compliance' ? `${value}%` : `${value} breaches`,
                  name === 'compliance' ? 'Compliance Rate' : 'Security Breaches'
                ]}
              />
              <Area 
                type="monotone" 
                dataKey="compliance" 
                stroke="#10B981" 
                fill="#10B981" 
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}