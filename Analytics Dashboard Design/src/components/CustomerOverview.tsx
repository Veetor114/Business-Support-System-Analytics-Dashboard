import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Input } from "./ui/input";
import { Search, MoreHorizontal, Users, Building2, Activity } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface Customer {
  id: string;
  name: string;
  instanceId: string;
  status: 'Active' | 'Suspended' | 'Deactivated';
  modules: string[];
  lastActivity: string;
  dataUsage: number;
  onboardingDate: string;
}

const mockCustomers: Customer[] = [
  {
    id: "CUST-001",
    name: "Dangote Agro-Sacks Limited",
    instanceId: "INST-DAS-001",
    status: "Active",
    modules: ["Farm_Mgmt", "Financial_Mgmt", "CRM"],
    lastActivity: "2024-10-03 14:30:00",
    dataUsage: 12.5,
    onboardingDate: "2024-01-15"
  },
  {
    id: "CUST-002", 
    name: "Nigerian Breweries Plc",
    instanceId: "INST-NBP-002",
    status: "Active",
    modules: ["Operations", "Supply_Chain", "Financial_Mgmt", "HR"],
    lastActivity: "2024-10-03 16:45:00",
    dataUsage: 45.2,
    onboardingDate: "2023-11-20"
  },
  {
    id: "CUST-003",
    name: "Oando Energy Services",
    instanceId: "INST-OES-003", 
    status: "Suspended",
    modules: ["Operations", "Financial_Mgmt"],
    lastActivity: "2024-09-28 09:15:00",
    dataUsage: 8.7,
    onboardingDate: "2024-03-10"
  },
  {
    id: "CUST-004",
    name: "ABC Transport Plc",
    instanceId: "INST-ABC-004",
    status: "Active",
    modules: ["Supply_Chain", "CRM", "Operations"],
    lastActivity: "2024-10-03 11:20:00", 
    dataUsage: 23.1,
    onboardingDate: "2024-02-05"
  },
  {
    id: "CUST-005",
    name: "First Bank Nigeria Ltd",
    instanceId: "INST-FBN-005",
    status: "Active",
    modules: ["Financial_Mgmt", "CRM", "HR", "Operations"],
    lastActivity: "2024-10-03 17:15:00", 
    dataUsage: 67.8,
    onboardingDate: "2023-08-12"
  },
  {
    id: "CUST-006",
    name: "MTN Nigeria Communications",
    instanceId: "INST-MTN-006",
    status: "Active",
    modules: ["CRM", "Operations", "Supply_Chain", "Financial_Mgmt"],
    lastActivity: "2024-10-03 16:20:00", 
    dataUsage: 89.3,
    onboardingDate: "2023-05-30"
  }
];

export function CustomerOverview() {
  const getStatusBadge = (status: Customer['status']) => {
    const variants = {
      'Active': 'default',
      'Suspended': 'secondary', 
      'Deactivated': 'destructive'
    } as const;
    
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Customer Instances
          </CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search customers..."
                className="pl-8 w-64"
              />
            </div>
            <Button size="sm">Add Customer</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Instance ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Modules</TableHead>
              <TableHead>Last Activity</TableHead>
              <TableHead>Data Usage (GB)</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{customer.name}</div>
                    <div className="text-sm text-muted-foreground">{customer.id}</div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{customer.instanceId}</TableCell>
                <TableCell>{getStatusBadge(customer.status)}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {customer.modules.slice(0, 2).map((module) => (
                      <Badge key={module} variant="outline" className="text-xs">
                        {module}
                      </Badge>
                    ))}
                    {customer.modules.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{customer.modules.length - 2}
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-sm">{customer.lastActivity}</TableCell>
                <TableCell>{customer.dataUsage}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Instance</DropdownMenuItem>
                      <DropdownMenuItem>View Audit Log</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Suspend Account</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}