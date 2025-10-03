import { MetricsCard } from "./components/MetricsCard";
import { CustomerOverview } from "./components/CustomerOverview";
import { PerformanceCharts } from "./components/PerformanceCharts";
import { AuditLogs } from "./components/AuditLogs";
import { RealTimeMonitor } from "./components/RealTimeMonitor";
import { WidgetCustomizer } from "./components/WidgetCustomizer";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { 
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  RefreshCw,
  Clock,
  TrendingUp,
  Shield,
  Activity,
  Building2,
  AlertTriangle
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate auto-refresh
  useEffect(() => {
    const refreshTimer = setInterval(() => {
      setLastRefresh(new Date());
    }, 30000); // Refresh every 30 seconds
    return () => clearInterval(refreshTimer);
  }, []);

  const handleManualRefresh = () => {
    setLastRefresh(new Date());
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <LayoutDashboard className="h-8 w-8 text-[#1E3A8A]" />
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  BEAPUtility Nigeria Limited - BSS Analytics
                </h1>
                <p className="text-sm text-muted-foreground">
                  Business Support System Dashboard - Nigerian Operations
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center gap-1 border-[#22C55E] text-[#22C55E]">
              <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse"></div>
              System Online
            </Badge>
            
            <div className="text-sm text-muted-foreground">
              Lagos Time: {currentTime.toLocaleString('en-NG', {
                timeZone: 'Africa/Lagos',
                hour12: true,
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </div>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleManualRefresh}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            
            <WidgetCustomizer />
            
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Status Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="text-sm">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span className="ml-2 font-medium text-foreground">
                    {lastRefresh.toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Active BNL Staff:</span>
                  <span className="ml-2 font-medium text-foreground">18 users online</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Nigerian Customer Instances:</span>
                  <span className="ml-2 font-medium text-foreground">2,847 active</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricsCard
            title="Average Customer Resolution Time"
            value={33}
            format="time"
            change={-12.5}
            changeType="decrease"
            subtitle="Target: < 60 min"
            icon={<Clock className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="Admin Efficiency Score"
            value={87.3}
            format="percentage"
            change={5.2}
            changeType="increase"
            subtitle="Successful ops/time spent"
            icon={<TrendingUp className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="Data Access Compliance Rate"
            value={99.5}
            format="percentage"
            change={0.3}
            changeType="increase"
            subtitle="Authorization adherence"
            icon={<Shield className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="BSS Query Performance"
            value={125}
            change={-8.2}
            changeType="decrease"
            subtitle="Average response time (ms)"
            icon={<Activity className="h-4 w-4" />}
          />
        </div>

        {/* Additional Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <MetricsCard
            title="Security Breaches"
            value={1}
            change={-50}
            changeType="decrease"
            subtitle="This month"
            icon={<AlertTriangle className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="Customer Impact Score"
            value={94.2}
            format="percentage"
            change={2.1}
            changeType="increase"
            subtitle="Issue reduction rate"
            icon={<Building2 className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="Data Modifications"
            value={1547}
            change={12.3}
            changeType="increase"
            subtitle="Monthly staff changes"
            icon={<Users className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="Report Generation Time"
            value={2.3}
            change={-15.4}
            changeType="decrease"
            subtitle="Average minutes"
            icon={<Clock className="h-4 w-4" />}
          />
          
          <MetricsCard
            title="Platform Health"
            value={99.9}
            format="percentage"
            change={0.1}
            changeType="increase"
            subtitle="System uptime"
            icon={<Activity className="h-4 w-4" />}
          />
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <CustomerOverview />
              <RealTimeMonitor />
            </div>
            <PerformanceCharts />
          </TabsContent>
          
          <TabsContent value="customers" className="space-y-6">
            <CustomerOverview />
          </TabsContent>
          
          <TabsContent value="analytics" className="space-y-6">
            <PerformanceCharts />
          </TabsContent>
          
          <TabsContent value="monitoring" className="space-y-6">
            <RealTimeMonitor />
          </TabsContent>
          
          <TabsContent value="audit" className="space-y-6">
            <AuditLogs />
          </TabsContent>
        </Tabs>

        {/* Footer Stats */}
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-[#1E3A8A]">2,847</div>
                <div className="text-sm text-muted-foreground">Active Nigerian Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#10B981]">25,642</div>
                <div className="text-sm text-muted-foreground">Daily Operations</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#60A5FA]">1.2 TB</div>
                <div className="text-sm text-muted-foreground">Data Processed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#22C55E]">18</div>
                <div className="text-sm text-muted-foreground">BNL Staff Online</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#EF4444]">5</div>
                <div className="text-sm text-muted-foreground">Open Issues</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#1E3A8A]">99.8%</div>
                <div className="text-sm text-muted-foreground">System Uptime</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}