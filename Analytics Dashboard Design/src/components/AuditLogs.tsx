import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Search, Filter, Download, Shield, Eye } from "lucide-react";
import { useState } from "react";

interface AuditLog {
  id: string;
  timestamp: string;
  staffId: string;
  staffName: string;
  customerId: string;
  customerName: string;
  module: string;
  actionType: 'READ' | 'CREATE' | 'UPDATE' | 'DELETE' | 'PROVISION' | 'DEPROVISION';
  entityType: string;
  entityId: string;
  ipAddress: string;
  details: string;
}

const mockAuditLogs: AuditLog[] = [
  {
    id: "LOG-001",
    timestamp: "2024-10-03 16:45:23",
    staffId: "STAFF-001",
    staffName: "Adebayo Olumide",
    customerId: "CUST-001",
    customerName: "Dangote Agro-Sacks Limited",
    module: "CRM",
    actionType: "UPDATE",
    entityType: "customer_record",
    entityId: "CR-12345",
    ipAddress: "41.58.125.102",
    details: "Updated customer contact information for Lagos branch"
  },
  {
    id: "LOG-002",
    timestamp: "2024-10-03 16:30:15",
    staffId: "STAFF-002", 
    staffName: "Chioma Okafor",
    customerId: "CUST-002",
    customerName: "Nigerian Breweries Plc",
    module: "Financial_Mgmt",
    actionType: "READ",
    entityType: "invoice",
    entityId: "INV-67890",
    ipAddress: "41.58.125.105",
    details: "Reviewed quarterly financial statements for audit compliance"
  },
  {
    id: "LOG-003",
    timestamp: "2024-10-03 16:15:42",
    staffId: "STAFF-001",
    staffName: "Adebayo Olumide", 
    customerId: "CUST-003",
    customerName: "Oando Energy Services",
    module: "Operations",
    actionType: "DELETE",
    entityType: "production_record",
    entityId: "PR-54321",
    ipAddress: "41.58.125.102",
    details: "Removed duplicate oil production record from Port Harcourt facility"
  },
  {
    id: "LOG-004",
    timestamp: "2024-10-03 16:00:18",
    staffId: "STAFF-003",
    staffName: "Ibrahim Musa",
    customerId: "CUST-004",
    customerName: "ABC Transport Plc",
    module: "Supply_Chain",
    actionType: "CREATE",
    entityType: "shipment_record",
    entityId: "SR-98765",
    ipAddress: "41.58.125.110",
    details: "Created interstate cargo shipment from Lagos to Abuja"
  },
  {
    id: "LOG-005",
    timestamp: "2024-10-03 15:45:33",
    staffId: "STAFF-004",
    staffName: "Aisha Mohammed",
    customerId: "CUST-005",
    customerName: "First Bank Nigeria Ltd",
    module: "Financial_Mgmt",
    actionType: "PROVISION",
    entityType: "module_access",
    entityId: "MA-11111",
    ipAddress: "41.58.125.115",
    details: "Activated advanced banking analytics module for all branches"
  },
  {
    id: "LOG-006",
    timestamp: "2024-10-03 15:30:20",
    staffId: "STAFF-005",
    staffName: "Emeka Nwosu",
    customerId: "CUST-006",
    customerName: "MTN Nigeria Communications",
    module: "CRM",
    actionType: "UPDATE",
    entityType: "subscriber_record",
    entityId: "SR-77889",
    ipAddress: "41.58.125.120",
    details: "Updated subscriber data management settings for FCT region"
  }
];

export function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [moduleFilter, setModuleFilter] = useState("all");

  const getActionBadge = (action: AuditLog['actionType']) => {
    const variants = {
      'READ': { variant: 'secondary' as const, label: 'Read' },
      'CREATE': { variant: 'default' as const, label: 'Create' },
      'UPDATE': { variant: 'outline' as const, label: 'Update' },
      'DELETE': { variant: 'destructive' as const, label: 'Delete' },
      'PROVISION': { variant: 'default' as const, label: 'Provision' },
      'DEPROVISION': { variant: 'destructive' as const, label: 'Deprovision' }
    };
    
    const config = variants[action];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredLogs = mockAuditLogs.filter(log => {
    const matchesSearch = searchTerm === "" || 
      log.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAction = actionFilter === "all" || log.actionType === actionFilter;
    const matchesModule = moduleFilter === "all" || log.module === moduleFilter;
    
    return matchesSearch && matchesAction && matchesModule;
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Audit Logs
          </CardTitle>
          <Button size="sm" variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
        
        {/* Filters */}
        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search logs..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Select value={actionFilter} onValueChange={setActionFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Action Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Actions</SelectItem>
              <SelectItem value="READ">Read</SelectItem>
              <SelectItem value="CREATE">Create</SelectItem>
              <SelectItem value="UPDATE">Update</SelectItem>
              <SelectItem value="DELETE">Delete</SelectItem>
              <SelectItem value="PROVISION">Provision</SelectItem>
              <SelectItem value="DEPROVISION">Deprovision</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Module" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Modules</SelectItem>
              <SelectItem value="CRM">CRM</SelectItem>
              <SelectItem value="Financial_Mgmt">Financial Management</SelectItem>
              <SelectItem value="Farm_Mgmt">Farm Management</SelectItem>
              <SelectItem value="Operations">Operations</SelectItem>
              <SelectItem value="Supply_Chain">Supply Chain</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Staff Member</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Module</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Entity</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{log.staffName}</div>
                    <div className="text-sm text-muted-foreground">{log.staffId}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{log.customerName}</div>
                    <div className="text-sm text-muted-foreground">{log.customerId}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{log.module}</Badge>
                </TableCell>
                <TableCell>{getActionBadge(log.actionType)}</TableCell>
                <TableCell>
                  <div>
                    <div className="text-sm">{log.entityType}</div>
                    <div className="text-xs text-muted-foreground font-mono">{log.entityId}</div>
                  </div>
                </TableCell>
                <TableCell className="max-w-xs">
                  <div className="truncate" title={log.details}>
                    {log.details}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{log.ipAddress}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredLogs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No audit logs found matching your criteria.
          </div>
        )}
      </CardContent>
    </Card>
  );
}