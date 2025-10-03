import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { 
  Settings, 
  Eye, 
  EyeOff, 
  Move, 
  BarChart3, 
  Users, 
  Activity, 
  Shield,
  Clock,
  Building2,
  TrendingUp
} from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

interface Widget {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  isVisible: boolean;
  position: number;
  category: 'metrics' | 'charts' | 'tables' | 'monitoring';
}

const availableWidgets: Widget[] = [
  {
    id: 'avg-resolution-time',
    name: 'Average Resolution Time',
    icon: <Clock className="h-4 w-4" />,
    description: 'Shows average customer issue resolution time',
    isVisible: true,
    position: 1,
    category: 'metrics'
  },
  {
    id: 'admin-efficiency',
    name: 'Admin Efficiency Score',
    icon: <TrendingUp className="h-4 w-4" />,
    description: 'Tracks BNL staff efficiency metrics',
    isVisible: true,
    position: 2,
    category: 'metrics'
  },
  {
    id: 'compliance-rate',
    name: 'Data Access Compliance',
    icon: <Shield className="h-4 w-4" />,
    description: 'Monitors data access compliance rate',
    isVisible: true,
    position: 3,
    category: 'metrics'
  },
  {
    id: 'query-performance',
    name: 'Query Performance Index',
    icon: <Activity className="h-4 w-4" />,
    description: 'Database query response times',
    isVisible: true,
    position: 4,
    category: 'metrics'
  },
  {
    id: 'customer-overview',
    name: 'Customer Instances',
    icon: <Building2 className="h-4 w-4" />,
    description: 'Overview of all customer instances',
    isVisible: true,
    position: 5,
    category: 'tables'
  },
  {
    id: 'performance-charts',
    name: 'Performance Charts',
    icon: <BarChart3 className="h-4 w-4" />,
    description: 'Visual performance analytics',
    isVisible: true,
    position: 6,
    category: 'charts'
  },
  {
    id: 'audit-logs',
    name: 'Audit Logs',
    icon: <Shield className="h-4 w-4" />,
    description: 'System audit and activity logs',
    isVisible: true,
    position: 7,
    category: 'tables'
  },
  {
    id: 'real-time-monitor',
    name: 'Real-Time Monitor',
    icon: <Activity className="h-4 w-4" />,
    description: 'Live system health monitoring',
    isVisible: true,
    position: 8,
    category: 'monitoring'
  },
  {
    id: 'staff-activity',
    name: 'Staff Activity Tracker',
    icon: <Users className="h-4 w-4" />,
    description: 'Track BNL staff activity and productivity',
    isVisible: false,
    position: 9,
    category: 'tables'
  },
  {
    id: 'module-usage',
    name: 'Module Usage Analytics',
    icon: <BarChart3 className="h-4 w-4" />,
    description: 'Analytics on customer module usage',
    isVisible: false,
    position: 10,
    category: 'charts'
  }
];

export function WidgetCustomizer() {
  const [widgets, setWidgets] = useState(availableWidgets);

  const toggleWidgetVisibility = (widgetId: string) => {
    setWidgets(prev => prev.map(widget => 
      widget.id === widgetId 
        ? { ...widget, isVisible: !widget.isVisible }
        : widget
    ));
  };

  const moveWidget = (widgetId: string, direction: 'up' | 'down') => {
    setWidgets(prev => {
      const sortedWidgets = [...prev].sort((a, b) => a.position - b.position);
      const currentIndex = sortedWidgets.findIndex(w => w.id === widgetId);
      
      if (
        (direction === 'up' && currentIndex === 0) ||
        (direction === 'down' && currentIndex === sortedWidgets.length - 1)
      ) {
        return prev;
      }
      
      const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
      const targetWidget = sortedWidgets[newIndex];
      
      return prev.map(widget => {
        if (widget.id === widgetId) {
          return { ...widget, position: targetWidget.position };
        }
        if (widget.id === targetWidget.id) {
          return { ...widget, position: sortedWidgets[currentIndex].position };
        }
        return widget;
      });
    });
  };

  const getCategoryBadge = (category: Widget['category']) => {
    const colors = {
      metrics: 'bg-[#1E3A8A]/10 text-[#1E3A8A]',
      charts: 'bg-[#10B981]/10 text-[#10B981]',
      tables: 'bg-[#60A5FA]/10 text-[#60A5FA]',
      monitoring: 'bg-[#EF4444]/10 text-[#EF4444]'
    };
    
    return (
      <Badge variant="secondary" className={colors[category]}>
        {category}
      </Badge>
    );
  };

  const visibleWidgets = widgets.filter(w => w.isVisible).length;
  const totalWidgets = widgets.length;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Settings className="h-4 w-4" />
          Customize Dashboard
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Dashboard Widget Settings
          </DialogTitle>
          <DialogDescription>
            Customize which widgets are visible on your dashboard and their order.
            {visibleWidgets} of {totalWidgets} widgets are currently visible.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid gap-4">
            {widgets
              .sort((a, b) => a.position - b.position)
              .map((widget, index) => (
                <Card key={widget.id} className={widget.isVisible ? 'ring-1 ring-primary/20' : 'opacity-60'}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          {widget.icon}
                          <span className="font-medium">{widget.name}</span>
                        </div>
                        {getCategoryBadge(widget.category)}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {/* Position controls */}
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => moveWidget(widget.id, 'up')}
                            disabled={index === 0}
                            className="h-8 w-8 p-0"
                          >
                            <Move className="h-3 w-3 rotate-180" />
                          </Button>
                          <span className="text-xs text-muted-foreground w-6 text-center">
                            {widget.position}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => moveWidget(widget.id, 'down')}
                            disabled={index === widgets.length - 1}
                            className="h-8 w-8 p-0"
                          >
                            <Move className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        {/* Visibility toggle */}
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={`widget-${widget.id}`} className="sr-only">
                            Toggle {widget.name}
                          </Label>
                          <Switch
                            id={`widget-${widget.id}`}
                            checked={widget.isVisible}
                            onCheckedChange={() => toggleWidgetVisibility(widget.id)}
                          />
                          {widget.isVisible ? (
                            <Eye className="h-4 w-4 text-[#22C55E]" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-[#6B7280]" />
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mt-2">
                      {widget.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              Changes are applied immediately to your dashboard
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setWidgets(prev => prev.map(w => ({ ...w, isVisible: false })));
                }}
              >
                Hide All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setWidgets(prev => prev.map(w => ({ ...w, isVisible: true })));
                }}
              >
                Show All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setWidgets(availableWidgets);
                }}
              >
                Reset to Default
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}