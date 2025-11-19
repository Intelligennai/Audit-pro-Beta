import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ScoreDonutChartProps {
  score: number;
  isDarkMode?: boolean;
}

const ScoreDonutChart: React.FC<ScoreDonutChartProps> = ({ score, isDarkMode = false }) => {
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];

  // Determine gradient colors based on score
  const getGradientColors = (score: number) => {
    if (score >= 80) return { start: '#34d399', end: '#10b981' }; // Emerald
    if (score >= 60) return { start: '#fbbf24', end: '#d97706' }; // Amber
    return { start: '#f87171', end: '#ef4444' }; // Red
  };

  const { start, end } = getGradientColors(score);
  const trailColor = isDarkMode ? '#1e293b' : '#f1f5f9'; 

  return (
    <div className="h-48 w-full relative flex justify-center items-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={start} />
              <stop offset="100%" stopColor={end} />
            </linearGradient>
          </defs>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65} 
            outerRadius={80}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
            cornerRadius={40}
          >
            <Cell key="score" fill="url(#scoreGradient)" />
            <Cell key="remaining" fill={trailColor} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-slate-800 dark:text-white block transition-colors font-heading tracking-tighter drop-shadow-sm">
          {score}
        </span>
      </div>
    </div>
  );
};

export default ScoreDonutChart;