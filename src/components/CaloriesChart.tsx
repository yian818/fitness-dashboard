import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { CaloriesData } from '../types';

interface CaloriesChartProps {
  title: string;
  data: CaloriesData[];
  chartType?: 'line' | 'bar';
}

const CaloriesChart: React.FC<CaloriesChartProps> = ({ 
  title, 
  data, 
  chartType = 'line' 
}) => {
  return (
    <div className="card" style={{ gridColumn: '1 / -1' }}>
      <h2 className="card-title">
        <span>🔥</span> {title}
      </h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#7f8c8d" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#7f8c8d" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)' 
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="calories" 
                stroke="#3498db" 
                strokeWidth={2}
                dot={{ fill: '#3498db', r: 4 }}
                activeDot={{ r: 6 }}
                name="消耗热量"
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#e74c3c" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="目标热量"
              />
            </LineChart>
          ) : (
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#7f8c8d" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#7f8c8d" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)' 
                }}
              />
              <Legend />
              <Bar 
                dataKey="calories" 
                fill="#3498db" 
                name="消耗热量"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="target" 
                fill="#e74c3c" 
                name="目标热量"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CaloriesChart;
