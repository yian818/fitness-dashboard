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
  Bar,
  AreaChart,
  Area
} from 'recharts';
import { CaloriesChartProps } from '../types';
import { CardWrapper } from './common';

const CaloriesChart: React.FC<CaloriesChartProps> = ({ 
  title, 
  data, 
  chartType = 'line',
  showTarget = true,
  height = 300,
  isLoading = false,
  error = null
}) => {
  // 处理空数据情况
  if (!data || data.length === 0) {
    return (
      <CardWrapper 
        title={title} 
        icon="🔥" 
        fullWidth={true}
        isLoading={isLoading} 
        error={error || "暂无数据"}
      >
        {null}
      </CardWrapper>
    );
  }

  // 自定义 Tooltip 内容
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="tooltip-value" style={{ color: entry.color }}>
              {entry.name}: {entry.value} kcal
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // 渲染图表内容
  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 20, right: 20, left: 0, bottom: 20 }
    };

    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#7f8c8d" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7f8c8d' }}
            />
            <YAxis 
              stroke="#7f8c8d" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7f8c8d' }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="rect"
            />
            <Bar 
              dataKey="calories" 
              fill="#3498db" 
              name="消耗热量"
              radius={[4, 4, 0, 0]}
              barSize={32}
            />
            {showTarget && (
              <Bar 
                dataKey="target" 
                fill="#e74c3c" 
                name="目标热量"
                radius={[4, 4, 0, 0]}
                barSize={32}
                opacity={0.7}
              />
            )}
          </BarChart>
        );
      
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3498db" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3498db" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e74c3c" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#e74c3c" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#7f8c8d" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7f8c8d' }}
            />
            <YAxis 
              stroke="#7f8c8d" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7f8c8d' }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
            <Area 
              type="monotone" 
              dataKey="calories" 
              stroke="#3498db" 
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCalories)"
              name="消耗热量"
            />
            {showTarget && (
              <Area 
                type="monotone" 
                dataKey="target" 
                stroke="#e74c3c" 
                strokeWidth={2}
                strokeDasharray="5 5"
                fillOpacity={1}
                fill="url(#colorTarget)"
                name="目标热量"
              />
            )}
          </AreaChart>
        );
      
      case 'line':
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#7f8c8d" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7f8c8d' }}
            />
            <YAxis 
              stroke="#7f8c8d" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7f8c8d' }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
            <Line 
              type="monotone" 
              dataKey="calories" 
              stroke="#3498db" 
              strokeWidth={2.5}
              dot={{ 
                fill: '#3498db', 
                r: 4,
                strokeWidth: 2,
                stroke: '#fff'
              }}
              activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
              name="消耗热量"
            />
            {showTarget && (
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#e74c3c" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="目标热量"
              />
            )}
          </LineChart>
        );
    }
  };

  return (
    <CardWrapper 
      title={title} 
      icon="🔥" 
      fullWidth={true}
      isLoading={isLoading} 
      error={error}
    >
      <div className="chart-container" style={{ height: `${height}px`, minHeight: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </CardWrapper>
  );
};

export default CaloriesChart;
