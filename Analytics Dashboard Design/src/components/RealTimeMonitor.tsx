import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Activity, 
  Server, 
  Database, 
  Wifi, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Users,
  Clock,
  TrendingUp
} from "lucide-react";
import { useState, useEffect } from "react";

interface SystemMetric {
  name: string;
  value: number;
  max: number;
  status: 'healthy' | 'warning' | 'critical';
  unit: string;
}

interface ActiveUser {
  id: string;
  name: string;
  role: string;
  lastAction: string;
  activeTime: string;
}

const initialMetrics: SystemMetric[] = [
  { name: 'CPU Usage', value: 45, max: 100, status: 'healthy', unit: '%' },
  { name: 'Memory Usage', value: 67, max: 100, status: 'warning', unit: '%' },
  { name: 'Database Connections', value: 23, max: 50, status: 'healthy', unit: '' },
  { name: 'API Response Time', value: 125, max: 500, status: 'healthy', unit: 'ms' },
  { name: 'Active Sessions', value: 156, max: 200, status: 'healthy', unit: '' },
  { name: 'Data Storage', value: 78, max: 100, status: 'warning', unit: '%' }
];

const activeUsers: ActiveUser[] = [
  { id: 'STAFF-001', name: 'Adebayo Olumide', role: 'Super Admin', lastAction: 'Updated Dangote customer record', activeTime: '2h 15m' },
  { id: 'STAFF-002', name: 'Chioma Okafor', role: 'Support Agent', lastAction: 'Generated Nigerian Breweries billing report', activeTime: '45m' },
  { id: 'STAFF-003', name: 'Ibrahim Musa', role: 'Technical Lead', lastAction: 'Provisioned MTN module access', activeTime: '1h 30m' },
  { id: 'STAFF-004', name: 'Aisha Mohammed', role: 'Billing Admin', lastAction: 'Reviewed First Bank invoice', activeTime: '20m' },
  { id: 'STAFF-005', name: 'Emeka Nwosu', role: 'Data Analyst', lastAction: 'Analyzed Oando performance metrics', activeTime: '1h 5m' },
  { id: 'STAFF-006', name: 'Kemi Adeyemi', role: 'Customer Success', lastAction: 'Onboarded new Lagos client', activeTime: '35m' }
];

export function RealTimeMonitor() {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => {
        const variation = (Math.random() - 0.5) * 10;
        const newValue = Math.max(0, Math.min(metric.max, metric.value + variation));
        
        let status: SystemMetric['status'] = 'healthy';
        if (metric.name === 'CPU Usage' || metric.name === 'Memory Usage' || metric.name === 'Data Storage') {
          if (newValue > 80) status = 'critical';
          else if (newValue > 60) status = 'warning';
        } else if (metric.name === 'API Response Time') {
          if (newValue > 300) status = 'critical';
          else if (newValue > 200) status = 'warning';
        } else {
          if (newValue > metric.max * 0.9) status = 'critical';
          else if (newValue > metric.max * 0.7) status = 'warning';
        }
        
        return { ...metric, value: Math.round(newValue), status };
      }));
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: SystemMetric['status']) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4 text-[#22C55E]" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-[#EF4444]" />;
      case 'critical':
        return <XCircle className="h-4 w-4 text-[#EF4444]" />;
    }
  };

  const getStatusColor = (status: SystemMetric['status']) => {
    switch (status) {
      case 'healthy':
        return 'text-[#22C55E]';
      case 'warning':
        return 'text-[#EF4444]';
      case 'critical':
        return 'text-[#EF4444]';
    }
  };

  const getProgressColor = (status: SystemMetric['status']) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Real-Time System Monitor
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-1 border-[#22C55E] text-[#22C55E]">
              <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse"></div>
              Live
            </Badge>
            <span className="text-sm text-muted-foreground">
              Last update: {lastUpdate.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="system" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="system" className="flex items-center gap-2">
              <Server className="h-4 w-4" />
              System Health
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Active Users
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Performance
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="system" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {metrics.map((metric) => (
                <Card key={metric.name}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{metric.name}</span>
                      {getStatusIcon(metric.status)}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-2xl font-bold ${getStatusColor(metric.status)}`}>
                          {metric.value}{metric.unit}
                        </span>
                        {metric.max > 0 && (
                          <span className="text-sm text-muted-foreground">
                            / {metric.max}{metric.unit}
                          </span>
                        )}
                      </div>
                      {metric.max > 0 && (
                        <Progress 
                          value={(metric.value / metric.max) * 100} 
                          className="h-2"
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="users" className="space-y-4">
            <div className="space-y-3">
              {activeUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-muted-foreground">{user.role}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">{user.lastAction}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Active: {user.activeTime}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="performance" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Database className="h-4 w-4" />
                    <span className="font-medium">Database Performance</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Query Response Time</span>
                      <span className="text-sm font-medium">12ms avg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Active Connections</span>
                      <span className="text-sm font-medium">23/50</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Throughput</span>
                      <span className="text-sm font-medium">1,240 ops/sec</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Wifi className="h-4 w-4" />
                    <span className="font-medium">Network Status</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Bandwidth Usage</span>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Latency</span>
                      <span className="text-sm font-medium">8ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Uptime</span>
                      <span className="text-sm font-medium">99.9%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}