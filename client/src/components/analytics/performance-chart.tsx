import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Loader2 } from "lucide-react";

interface PerformanceChartProps {
  isLoading: boolean;
  timeRange: string;
  type: 'engagement' | 'reach';
}

export function PerformanceChart({ isLoading, timeRange, type }: PerformanceChartProps) {
  // Generate mock data based on time range selected
  // In a real app, this would come from the API
  const generateMockData = () => {
    let days = 7;
    
    switch (timeRange) {
      case '30days':
        days = 30;
        break;
      case '90days':
        days = 90;
        break;
      case 'alltime':
        days = 180;
        break;
      default:
        days = 7;
    }
    
    // Only generate a reasonable number of data points
    const interval = days > 30 ? 7 : 1;
    const data = [];
    
    const now = new Date();
    
    for (let i = days; i >= 0; i -= interval) {
      const date = new Date();
      date.setDate(now.getDate() - i);
      
      if (type === 'engagement') {
        data.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          likes: Math.floor(Math.random() * 50) + 10,
          comments: Math.floor(Math.random() * 20) + 5,
          shares: Math.floor(Math.random() * 15) + 2
        });
      } else {
        data.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          views: Math.floor(Math.random() * 500) + 100,
          uniqueVisitors: Math.floor(Math.random() * 300) + 50
        });
      }
    }
    
    return data;
  };
  
  const chartData = generateMockData();
  
  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }
  
  if (type === 'engagement') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip
            formatter={(value, name) => [`${value}`, name.charAt(0).toUpperCase() + name.slice(1)]}
          />
          <Bar dataKey="likes" stackId="a" fill="#3B82F6" name="Likes" />
          <Bar dataKey="comments" stackId="a" fill="#10B981" name="Comments" />
          <Bar dataKey="shares" stackId="a" fill="#8B5CF6" name="Shares" />
        </BarChart>
      </ResponsiveContainer>
    );
  }
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={chartData}
        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip
          formatter={(value, name) => [
            `${value}`, 
            name === 'views' ? 'Views' : 'Unique Visitors'
          ]}
        />
        <Line type="monotone" dataKey="views" stroke="#3B82F6" activeDot={{ r: 8 }} name="Views" />
        <Line type="monotone" dataKey="uniqueVisitors" stroke="#10B981" name="Unique Visitors" />
      </LineChart>
    </ResponsiveContainer>
  );
}
