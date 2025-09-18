import React, { useState } from 'react';
import { 
  ShoppingCart, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Users, 
  Eye, 
  Target, 
  Search, 
  Star, 
  AlertTriangle,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Award,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Filter,
  Download,
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Calendar,
  Globe,
  Truck,
  Shield,
  Heart,
  MessageSquare,
  Settings,
  Info
} from 'lucide-react';

// Interactive Chart Components
const InteractiveLineChart = ({ data, title, color = "#3B82F6", height = 200 }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  const points = data.map((item, index) => ({
    x: (index / (data.length - 1)) * 300,
    y: height - 40 - ((item.value - minValue) / range) * (height - 80),
    ...item
  }));

  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  return (
    <div className="relative">
      <h4 className="text-sm font-medium text-gray-700 mb-2">{title}</h4>
      <svg width="300" height={height} className="overflow-visible">
        <defs>
          <linearGradient id={`gradient-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.05"/>
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1="0"
            y1={40 + (i * (height - 80) / 4)}
            x2="300"
            y2={40 + (i * (height - 80) / 4)}
            stroke="#E5E7EB"
            strokeWidth="1"
          />
        ))}
        
        {/* Area fill */}
        <path
          d={`${pathData} L 300 ${height - 40} L 0 ${height - 40} Z`}
          fill={`url(#gradient-${title})`}
        />
        
        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="2"
        />
        
        {/* Data points */}
        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="4"
            fill={color}
            className="cursor-pointer hover:r-6 transition-all"
            onMouseEnter={(e) => {
              setHoveredPoint(point);
              setMousePos({ x: e.clientX, y: e.clientY });
            }}
            onMouseLeave={() => setHoveredPoint(null)}
          />
        ))}
        
        {/* X-axis labels */}
        {points.map((point, index) => (
          <text
            key={index}
            x={point.x}
            y={height - 10}
            textAnchor="middle"
            className="text-xs fill-gray-500"
          >
            {point.label}
          </text>
        ))}
      </svg>
      
      {/* Tooltip */}
      {hoveredPoint && (
        <div 
          className="fixed z-50 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm pointer-events-none"
          style={{ 
            left: mousePos.x + 10, 
            top: mousePos.y - 40,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="font-medium">{hoveredPoint.label}</div>
          <div className="text-blue-300">{hoveredPoint.tooltip || hoveredPoint.value}</div>
        </div>
      )}
    </div>
  );
};

const InteractiveBarChart = ({ data, title, color = "#10B981", height = 200 }) => {
  const [hoveredBar, setHoveredBar] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const maxValue = Math.max(...data.map(d => d.value));
  const barWidth = 300 / data.length - 10;

  return (
    <div className="relative">
      <h4 className="text-sm font-medium text-gray-700 mb-2">{title}</h4>
      <svg width="300" height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1="0"
            y1={40 + (i * (height - 80) / 4)}
            x2="300"
            y2={40 + (i * (height - 80) / 4)}
            stroke="#E5E7EB"
            strokeWidth="1"
          />
        ))}
        
        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * (height - 80);
          const x = index * (300 / data.length) + 5;
          const y = height - 40 - barHeight;
          
          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill={color}
              className="cursor-pointer hover:opacity-80 transition-all"
              onMouseEnter={(e) => {
                setHoveredBar(item);
                setMousePos({ x: e.clientX, y: e.clientY });
              }}
              onMouseLeave={() => setHoveredBar(null)}
            />
          );
        })}
        
        {/* X-axis labels */}
        {data.map((item, index) => (
          <text
            key={index}
            x={index * (300 / data.length) + 5 + barWidth / 2}
            y={height - 10}
            textAnchor="middle"
            className="text-xs fill-gray-500"
          >
            {item.label}
          </text>
        ))}
      </svg>
      
      {/* Tooltip */}
      {hoveredBar && (
        <div 
          className="fixed z-50 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm pointer-events-none"
          style={{ 
            left: mousePos.x + 10, 
            top: mousePos.y - 40,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="font-medium">{hoveredBar.label}</div>
          <div className="text-green-300">{hoveredBar.tooltip || hoveredBar.value}</div>
        </div>
      )}
    </div>
  );
};

const InteractivePieChart = ({ data, title, colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"] }) => {
  const [hoveredSegment, setHoveredSegment] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;

  const segments = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle += angle;

    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;

    const largeArcFlag = angle > 180 ? 1 : 0;
    const x1 = 75 + 60 * Math.cos(startAngleRad);
    const y1 = 75 + 60 * Math.sin(startAngleRad);
    const x2 = 75 + 60 * Math.cos(endAngleRad);
    const y2 = 75 + 60 * Math.sin(endAngleRad);

    const pathData = [
      `M 75 75`,
      `L ${x1} ${y1}`,
      `A 60 60 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `Z`
    ].join(' ');

    return {
      ...item,
      pathData,
      percentage: percentage.toFixed(1),
      color: colors[index % colors.length]
    };
  });

  return (
    <div className="relative">
      <h4 className="text-sm font-medium text-gray-700 mb-2">{title}</h4>
      <div className="flex items-center space-x-4">
        <svg width="150" height="150" className="overflow-visible">
          {segments.map((segment, index) => (
            <path
              key={index}
              d={segment.pathData}
              fill={segment.color}
              className="cursor-pointer hover:opacity-80 transition-all"
              onMouseEnter={(e) => {
                setHoveredSegment(segment);
                setMousePos({ x: e.clientX, y: e.clientY });
              }}
              onMouseLeave={() => setHoveredSegment(null)}
            />
          ))}
        </svg>
        
        <div className="space-y-2">
          {segments.map((segment, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: segment.color }}
              />
              <span className="text-gray-600">{segment.label}</span>
              <span className="font-medium">{segment.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Tooltip */}
      {hoveredSegment && (
        <div 
          className="fixed z-50 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm pointer-events-none"
          style={{ 
            left: mousePos.x + 10, 
            top: mousePos.y - 40,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="font-medium">{hoveredSegment.label}</div>
          <div className="text-blue-300">{hoveredSegment.tooltip || `${hoveredSegment.value} (${hoveredSegment.percentage}%)`}</div>
        </div>
      )}
    </div>
  );
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [hoveredBar, setHoveredBar] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('30D');

  // Sample data for charts
  const revenueData = [
    { label: 'Jan', value: 12500, tooltip: '$12,500 Revenue' },
    { label: 'Feb', value: 15200, tooltip: '$15,200 Revenue' },
    { label: 'Mar', value: 18900, tooltip: '$18,900 Revenue' },
    { label: 'Apr', value: 22100, tooltip: '$22,100 Revenue' },
    { label: 'May', value: 19800, tooltip: '$19,800 Revenue' },
    { label: 'Jun', value: 25400, tooltip: '$25,400 Revenue' },
    { label: 'Jul', value: 28600, tooltip: '$28,600 Revenue' }
  ];

  const trafficData = [
    { label: 'Mon', value: 1250, tooltip: '1,250 Sessions' },
    { label: 'Tue', value: 1580, tooltip: '1,580 Sessions' },
    { label: 'Wed', value: 1890, tooltip: '1,890 Sessions' },
    { label: 'Thu', value: 2100, tooltip: '2,100 Sessions' },
    { label: 'Fri', value: 1980, tooltip: '1,980 Sessions' },
    { label: 'Sat', value: 2340, tooltip: '2,340 Sessions' },
    { label: 'Sun', value: 2180, tooltip: '2,180 Sessions' }
  ];

  const keywordRankData = [
    { label: 'Top 5', value: 12, tooltip: '12 Keywords in Top 5' },
    { label: '6-10', value: 18, tooltip: '18 Keywords in 6-10' },
    { label: '11-20', value: 25, tooltip: '25 Keywords in 11-20' },
    { label: '21-50', value: 32, tooltip: '32 Keywords in 21-50' },
    { label: '51+', value: 15, tooltip: '15 Keywords below 50' }
  ];

  const competitorData = [
    { label: 'Week 1', value: 28.99, tooltip: 'Competitor avg: $28.99' },
    { label: 'Week 2', value: 29.50, tooltip: 'Competitor avg: $29.50' },
    { label: 'Week 3', value: 27.80, tooltip: 'Competitor avg: $27.80' },
    { label: 'Week 4', value: 30.20, tooltip: 'Competitor avg: $30.20' }
  ];

  const reviewSentimentData = [
    { label: '5 Star', value: 67, tooltip: '67% Five Star Reviews' },
    { label: '4 Star', value: 22, tooltip: '22% Four Star Reviews' },
    { label: '3 Star', value: 7, tooltip: '7% Three Star Reviews' },
    { label: '2 Star', value: 3, tooltip: '3% Two Star Reviews' },
    { label: '1 Star', value: 1, tooltip: '1% One Star Reviews' }
  ];

  const trafficSourceData = [
    { label: 'Organic', value: 45, tooltip: '45% Organic Traffic' },
    { label: 'Sponsored', value: 35, tooltip: '35% Sponsored Ads' },
    { label: 'Direct', value: 15, tooltip: '15% Direct Traffic' },
    { label: 'External', value: 5, tooltip: '5% External Sources' }
  ];

  const campaignPerformanceData = [
    { label: 'Week 1', value: 1850, tooltip: '$1,850 Ad Spend' },
    { label: 'Week 2', value: 2100, tooltip: '$2,100 Ad Spend' },
    { label: 'Week 3', value: 1950, tooltip: '$1,950 Ad Spend' },
    { label: 'Week 4', value: 2340, tooltip: '$2,340 Ad Spend' }
  ];

  const inventoryLevelsData = [
    { label: 'D-Con 1pk', value: 145, tooltip: '145 units in stock' },
    { label: 'D-Con 2pk', value: 89, tooltip: '89 units in stock' },
    { label: 'D-Con 4pk', value: 67, tooltip: '67 units in stock' },
    { label: 'Lysol 1pk', value: 234, tooltip: '234 units in stock' },
    { label: 'Lysol 2pk', value: 156, tooltip: '156 units in stock' }
  ];

  // Product data with variants
  const productData = [
    {
      sku: 'HYD-8001-1PK',
      name: 'D-Con Mouse Trap - 1 Pack',
      variant: '1 Pack',
      quantity: 145,
      status: 'In Stock',
      productCost: 14.88,
      shipCost: 0,
      price: 30.60,
      profit: 15.72,
      margin: 51.4,
      bsr: 12450,
      rating: 4.3,
      reviews: 1247,
      salesVelocity: 45
    },
    {
      sku: 'HYD-8001-2PK',
      name: 'D-Con Mouse Trap - 2 Pack',
      variant: '2 Pack',
      quantity: 89,
      status: 'Low Stock',
      productCost: 25.50,
      shipCost: 4.15,
      price: 52.80,
      profit: 23.15,
      margin: 43.8,
      bsr: 8920,
      rating: 4.4,
      reviews: 892,
      salesVelocity: 32
    },
    {
      sku: 'HYD-8001-4PK',
      name: 'D-Con Mouse Trap - 4 Pack',
      variant: '4 Pack',
      quantity: 67,
      status: 'Low Stock',
      productCost: 48.20,
      shipCost: 6.80,
      price: 98.40,
      profit: 43.40,
      margin: 44.1,
      bsr: 15680,
      rating: 4.2,
      reviews: 456,
      salesVelocity: 18
    },
    {
      sku: 'HYA-8501-1PK',
      name: 'Lysol Disinfectant Spray - 1 Pack',
      variant: '1 Pack',
      quantity: 234,
      status: 'In Stock',
      productCost: 7.08,
      shipCost: 7.28,
      price: 22.99,
      profit: 8.63,
      margin: 37.5,
      bsr: 3450,
      rating: 4.6,
      reviews: 2341,
      salesVelocity: 78
    },
    {
      sku: 'HYA-8501-2PK',
      name: 'Lysol Disinfectant Spray - 2 Pack',
      variant: '2 Pack',
      quantity: 156,
      status: 'In Stock',
      productCost: 13.80,
      shipCost: 8.50,
      price: 42.99,
      profit: 20.69,
      margin: 48.1,
      bsr: 5670,
      rating: 4.5,
      reviews: 1567,
      salesVelocity: 56
    },
    {
      sku: 'HYA-8501-4PK',
      name: 'Lysol Disinfectant Spray - 4 Pack',
      variant: '4 Pack',
      quantity: 98,
      status: 'In Stock',
      productCost: 26.40,
      shipCost: 12.20,
      price: 79.99,
      profit: 41.39,
      margin: 51.7,
      bsr: 8920,
      rating: 4.4,
      reviews: 789,
      salesVelocity: 34
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'advertising', name: 'Advertising', icon: Target },
    { id: 'inventory', name: 'Inventory', icon: Package },
    { id: 'keywords', name: 'Keywords', icon: Search },
    { id: 'analytics', name: 'Analytics', icon: PieChart },
    { id: 'products', name: 'Products', icon: ShoppingCart }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Enhanced KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">$125,420</p>
              <p className="text-sm text-green-600 flex items-center">
                <ArrowUp className="w-4 h-4 mr-1" />
                +18.5% vs last month
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Profit</p>
              <p className="text-2xl font-bold text-gray-900">$34,567</p>
              <p className="text-sm text-gray-500">Margin: 27.6%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sessions</p>
              <p className="text-2xl font-bold text-gray-900">45,670</p>
              <p className="text-sm text-gray-500">CVR: 8.4%</p>
            </div>
            <Users className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ACOS</p>
              <p className="text-2xl font-bold text-gray-900">18.7%</p>
              <p className="text-sm text-gray-500">ROAS: 5.35x</p>
            </div>
            <Target className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Units Sold</p>
              <p className="text-2xl font-bold text-gray-900">5,234</p>
              <p className="text-sm text-gray-500">AOV: $32.61</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-indigo-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ROI</p>
              <p className="text-2xl font-bold text-gray-900">156.8%</p>
              <p className="text-sm text-green-600">IPI: 567</p>
            </div>
            <Award className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Revenue vs Profit Trend */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Revenue vs Profit Trend</h3>
          <div className="flex space-x-2">
            {['7D', '30D', '90D'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InteractiveLineChart 
            data={revenueData} 
            title="Revenue Analytics" 
            color="#3B82F6"
          />
          <InteractiveLineChart 
            data={revenueData.map(d => ({ ...d, value: d.value * 0.276, tooltip: `$${(d.value * 0.276).toFixed(0)} Profit` }))} 
            title="Profit Analytics" 
            color="#10B981"
          />
        </div>
      </div>

      {/* Traffic & Conversion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic & Conversion</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Sessions</span>
              <span className="font-semibold">45,670</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Page Views</span>
              <span className="font-semibold">78,450</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Conversion Rate</span>
              <span className="font-semibold">8.4%</span>
            </div>
          </div>
          <div className="mt-4">
            <InteractiveBarChart 
              data={trafficData} 
              title="Daily Sessions" 
              color="#8B5CF6"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h3>
          <InteractivePieChart 
            data={trafficSourceData} 
            title="Traffic Distribution"
          />
        </div>
      </div>
    </div>
  );

  const renderAdvertising = () => (
    <div className="space-y-6">
      {/* PPC Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Ad Spend</p>
              <p className="text-2xl font-bold text-gray-900">$8,240</p>
              <p className="text-sm text-green-600 flex items-center">
                <ArrowUp className="w-4 h-4 mr-1" />
                +12% vs last month
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Ad Sales</p>
              <p className="text-2xl font-bold text-gray-900">$44,120</p>
              <p className="text-sm text-green-600 flex items-center">
                <ArrowUp className="w-4 h-4 mr-1" />
                +18% vs last month
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ACOS</p>
              <p className="text-2xl font-bold text-gray-900">18.7%</p>
              <p className="text-sm text-green-600 flex items-center">
                <ArrowDown className="w-4 h-4 mr-1" />
                -2.3% improvement
              </p>
            </div>
            <Target className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ROAS</p>
              <p className="text-2xl font-bold text-gray-900">5.35x</p>
              <p className="text-sm text-green-600">Strong performance</p>
            </div>
            <Zap className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">TACoS</p>
              <p className="text-2xl font-bold text-gray-900">6.6%</p>
              <p className="text-sm text-green-600">Healthy ratio</p>
            </div>
            <PieChart className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Campaign Controls */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Campaign Management</h3>
          <div className="flex space-x-3">
            <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              Create Campaign
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <InteractiveLineChart 
            data={campaignPerformanceData} 
            title="Campaign Performance (Ad Spend)" 
            color="#EF4444"
          />
          <InteractiveLineChart 
            data={[
              { label: 'Week 1', value: 19.2, tooltip: '19.2% ACOS' },
              { label: 'Week 2', value: 18.8, tooltip: '18.8% ACOS' },
              { label: 'Week 3', value: 17.9, tooltip: '17.9% ACOS' },
              { label: 'Week 4', value: 18.7, tooltip: '18.7% ACOS' }
            ]} 
            title="ACOS Trend" 
            color="#F59E0B"
          />
        </div>

        {/* Campaign Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Spend</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ACOS</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ROAS</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">D-Con Auto Campaign</div>
                  <div className="text-sm text-gray-500">Automatic Targeting</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$2,450</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$13,120</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">18.7%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">5.35x</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                  <button className="text-red-600 hover:text-red-900">Pause</button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">Lysol Manual Campaign</div>
                  <div className="text-sm text-gray-500">Manual Targeting</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$3,120</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$18,900</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">16.5%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">6.06x</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                  <button className="text-red-600 hover:text-red-900">Pause</button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">Brand Defense Campaign</div>
                  <div className="text-sm text-gray-500">Exact Match</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Paused</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1,890</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$8,450</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">22.4%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4.47x</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-green-600 hover:text-green-900 mr-3">Resume</button>
                  <button className="text-blue-600 hover:text-blue-900">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderInventory = () => (
    <div className="space-y-6">
      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Units</p>
              <p className="text-2xl font-bold text-gray-900">789</p>
              <p className="text-sm text-green-600">+5.2% vs last week</p>
            </div>
            <Package className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Low Stock Items</p>
              <p className="text-2xl font-bold text-orange-600">3</p>
              <p className="text-sm text-orange-600">Needs attention</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Inbound Units</p>
              <p className="text-2xl font-bold text-gray-900">450</p>
              <p className="text-sm text-blue-600">Arriving in 3-5 days</p>
            </div>
            <Truck className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Days of Supply</p>
              <p className="text-2xl font-bold text-gray-900">28</p>
              <p className="text-sm text-green-600">Healthy level</p>
            </div>
            <Clock className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Inventory Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <InteractiveBarChart 
            data={inventoryLevelsData} 
            title="Current Inventory Levels" 
            color="#3B82F6"
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <InteractiveLineChart 
            data={[
              { label: 'Week 1', value: 45, tooltip: '45 units/day avg' },
              { label: 'Week 2', value: 52, tooltip: '52 units/day avg' },
              { label: 'Week 3', value: 38, tooltip: '38 units/day avg' },
              { label: 'Week 4', value: 61, tooltip: '61 units/day avg' }
            ]} 
            title="Sales Velocity (Units/Day)" 
            color="#10B981"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Inventory Details</h3>
            <div className="flex space-x-3">
              <button className="text-gray-500 hover:text-gray-700">
                <Filter className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reserved</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inbound</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales Velocity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days of Supply</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {productData.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.variant}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.sku}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{Math.floor(product.quantity * 0.1)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{Math.floor(product.quantity * 0.8)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.salesVelocity}/day</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{Math.floor(product.quantity / product.salesVelocity)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.status === 'In Stock' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderKeywords = () => (
    <div className="space-y-6">
      {/* Keyword Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tracked Keywords</p>
              <p className="text-2xl font-bold text-gray-900">5</p>
              <p className="text-sm text-blue-600">Active monitoring</p>
            </div>
            <Search className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Rank</p>
              <p className="text-2xl font-bold text-gray-900">#9</p>
              <p className="text-sm text-green-600">+2 positions</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Clicks</p>
              <p className="text-2xl font-bold text-gray-900">5,387</p>
              <p className="text-sm text-green-600">+12.5% vs last week</p>
            </div>
            <Eye className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg CTR</p>
              <p className="text-2xl font-bold text-gray-900">3.6%</p>
              <p className="text-sm text-green-600">Above average</p>
            </div>
            <Target className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Keyword Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <InteractiveBarChart 
            data={keywordRankData} 
            title="Keyword Rank Distribution" 
            color="#8B5CF6"
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <InteractiveLineChart 
            data={[
              { label: 'Week 1', value: 4850, tooltip: '4,850 clicks' },
              { label: 'Week 2', value: 5120, tooltip: '5,120 clicks' },
              { label: 'Week 3', value: 4980, tooltip: '4,980 clicks' },
              { label: 'Week 4', value: 5387, tooltip: '5,387 clicks' }
            ]} 
            title="Click Performance Trend" 
            color="#F59E0B"
          />
        </div>
      </div>

      {/* Keyword Performance Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Keyword Performance & SEO Analytics</h3>
            <div className="flex space-x-3">
              <button className="text-gray-500 hover:text-gray-700">
                <Filter className="w-5 h-5" />
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                Track Keyword
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Keyword</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Search Volume</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Impressions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clicks</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CTR</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CPC</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Spend</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ACOS</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">mouse trap</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#3</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">45,000</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">12,450</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1,890</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15.2%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$0.85</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1,607</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$8,920</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">18.0%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">d-con mouse trap</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#7</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">18,500</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">8,920</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1,245</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">14.0%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$0.92</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1,145</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$6,780</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">16.9%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">lysol spray</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#5</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">32,000</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15,680</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1,890</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">12.1%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$0.78</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1,474</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$9,450</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">15.6%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">disinfectant spray</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#12</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">28,900</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">9,450</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">892</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">9.4%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1.12</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$999</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$4,560</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600">21.9%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">pest control</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#18</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15,600</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">5,670</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">470</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">8.3%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1.35</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$635</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$2,890</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600">22.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      {/* Advanced Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Competitor Analysis</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Avg Competitor Price</span>
              <span className="font-semibold">$29.12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Price Advantage</span>
              <span className="font-semibold text-green-600">+5.1%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Market Share</span>
              <span className="font-semibold">12.4%</span>
            </div>
          </div>
          <div className="mt-4">
            <InteractiveLineChart 
              data={competitorData} 
              title="Competitor Price Tracking" 
              color="#EF4444"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Review Sentiment Analysis</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Positive Reviews</span>
              <span className="font-semibold text-green-600">89.2%</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  5 Star
                </span>
                <span>67%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  4 Star
                </span>
                <span>22%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center">
                  <Star className="w-4 h-4 text-gray-400 mr-1" />
                  3 Star
                </span>
                <span>7%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center">
                  <Star className="w-4 h-4 text-gray-400 mr-1" />
                  2 Star
                </span>
                <span>3%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center">
                  <Star className="w-4 h-4 text-gray-400 mr-1" />
                  1 Star
                </span>
                <span>1%</span>
              </div>
            </div>
          </div>
          <InteractiveBarChart 
            data={reviewSentimentData} 
            title="Review Distribution" 
            color="#F59E0B"
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fulfillment Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">On-time Delivery</span>
              <span className="font-semibold text-green-600">98.5%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Order Defect Rate</span>
              <span className="font-semibold text-green-600">0.8%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Valid Tracking Rate</span>
              <span className="font-semibold text-green-600">99.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">IPI Score</span>
              <span className="font-semibold text-blue-600">567</span>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <InteractiveLineChart 
            data={[
              { label: 'Week 1', value: 87.2, tooltip: '87.2% Positive Sentiment' },
              { label: 'Week 2', value: 88.5, tooltip: '88.5% Positive Sentiment' },
              { label: 'Week 3', value: 89.1, tooltip: '89.1% Positive Sentiment' },
              { label: 'Week 4', value: 89.2, tooltip: '89.2% Positive Sentiment' }
            ]} 
            title="Review Sentiment Trend" 
            color="#10B981"
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <InteractiveLineChart 
            data={[
              { label: 'Week 1', value: 4.1, tooltip: '4.1 Average Rating' },
              { label: 'Week 2', value: 4.2, tooltip: '4.2 Average Rating' },
              { label: 'Week 3', value: 4.3, tooltip: '4.3 Average Rating' },
              { label: 'Week 4', value: 4.3, tooltip: '4.3 Average Rating' }
            ]} 
            title="Average Rating Trend" 
            color="#F59E0B"
          />
        </div>
      </div>

      {/* Competitor Analysis Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Competitor Analysis</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Competitor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">BSR</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reviews</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Est. Sales</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Market Share</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Competitor A</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$28.99</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#8,450</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4.2</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1,890</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">~$45K/mo</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">18.5%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Competitor B</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$32.50</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#12,890</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4.0</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">945</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">~$32K/mo</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">14.2%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Competitor C</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$26.75</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#15,670</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4.4</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2,340</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">~$28K/mo</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">11.8%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      {/* Product Management KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Profit</p>
              <p className="text-2xl font-bold text-gray-900">$34,567</p>
              <p className="text-sm text-gray-500">Margin: 27.6%</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sessions</p>
              <p className="text-2xl font-bold text-gray-900">45,670</p>
              <p className="text-sm text-gray-500">CVR: 8.4%</p>
            </div>
            <Users className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ACOS</p>
              <p className="text-2xl font-bold text-gray-900">18.7%</p>
              <p className="text-sm text-gray-500">ROAS: 5.35x</p>
            </div>
            <Target className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Units Sold</p>
              <p className="text-2xl font-bold text-gray-900">5,234</p>
              <p className="text-sm text-gray-500">AOV: $32.61</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-indigo-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ROI</p>
              <p className="text-2xl font-bold text-gray-900">156.8%</p>
              <p className="text-sm text-green-600">Excellent</p>
            </div>
            <Award className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">IPI Score</p>
              <p className="text-2xl font-bold text-gray-900">567</p>
              <p className="text-sm text-green-600">Healthy</p>
            </div>
            <Package className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Revenue vs Profit Trend */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Revenue vs Profit Trend</h3>
          <div className="flex space-x-2">
            {['7D', '30D', '90D'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InteractiveLineChart 
            data={revenueData} 
            title="Revenue Analytics" 
            color="#3B82F6"
          />
          <InteractiveBarChart 
            data={revenueData.map(d => ({ ...d, value: d.value * 0.276, tooltip: `$${(d.value * 0.276).toFixed(0)} Profit` }))} 
            title="Revenue & Profit Analytics" 
            color="#10B981"
          />
        </div>
      </div>

      {/* Traffic & Conversion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic & Conversion</h3>
          <div className="space-y-4 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Sessions</span>
              <span className="font-semibold">45,670</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Page Views</span>
              <span className="font-semibold">78,450</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Conversion Rate</span>
              <span className="font-semibold">8.4%</span>
            </div>
          </div>
          <InteractiveLineChart 
            data={trafficData} 
            title="Daily Traffic Trend" 
            color="#8B5CF6"
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Performance</h3>
          <InteractiveBarChart 
            data={[
              { label: 'D-Con 1pk', value: 45, tooltip: '45 units/day velocity' },
              { label: 'D-Con 2pk', value: 32, tooltip: '32 units/day velocity' },
              { label: 'D-Con 4pk', value: 18, tooltip: '18 units/day velocity' },
              { label: 'Lysol 1pk', value: 78, tooltip: '78 units/day velocity' },
              { label: 'Lysol 2pk', value: 56, tooltip: '56 units/day velocity' }
            ]} 
            title="Sales Velocity by Product" 
            color="#F59E0B"
          />
        </div>
      </div>

      {/* Product Information Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Product Information & Variants</h3>
            <div className="flex space-x-3">
              <button className="text-gray-500 hover:text-gray-700">
                <Filter className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700">
                <Download className="w-5 h-5" />
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Profit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Margin</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">BSR</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {productData.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.sku}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {product.variant}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${(product.productCost + product.shipCost).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.profit.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${
                      product.margin > 40 ? 'text-green-600' : 
                      product.margin > 30 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {product.margin.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{product.bsr.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-900">{product.rating}</span>
                      <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.status === 'In Stock' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {product.quantity} units
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900 mr-3">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <ShoppingCart className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Amazon Seller Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-gray-700">
                <Settings className="w-6 h-6" />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">AS</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'advertising' && renderAdvertising()}
        {activeTab === 'inventory' && renderInventory()}
        {activeTab === 'keywords' && renderKeywords()}
        {activeTab === 'analytics' && renderAnalytics()}
        {activeTab === 'products' && renderProducts()}
      </main>
    </div>
  );
};

export default Dashboard;