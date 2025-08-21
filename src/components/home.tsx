import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Search,
  Plus,
  FileText,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DocumentTemplateHub from "./DocumentTemplateHub";
import DocumentWorkspace from "./DocumentWorkspace";
import ProjectDashboard from "./ProjectDashboard";

const Home = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock data for recent documents
  const recentDocuments = [
    {
      id: 1,
      title: "Commercial Solar PV Project - Document Package",
      type: "Commissioning Pack",
      updatedAt: "2 hours ago",
      status: "In Progress",
      user: "Alex Johnson",
      userAvatar: "AJ",
    },
    {
      id: 2,
      title: "Residential Solar Installation Report",
      type: "Installation Report",
      updatedAt: "Yesterday",
      status: "Completed",
      user: "Maria Garcia",
      userAvatar: "MG",
    },
    {
      id: 3,
      title: "Industrial Solar Feasibility Study",
      type: "Feasibility Report",
      updatedAt: "3 days ago",
      status: "Under Review",
      user: "David Kim",
      userAvatar: "DK",
    },
  ];

  // Mock data for pending approvals
  const pendingApprovals = [
    {
      id: 1,
      title: "SSEG Registration Forms",
      project: "ABC Commercial Building",
      requestedBy: "Sarah Wilson",
      dueDate: "Today",
      priority: "High",
    },
    {
      id: 2,
      title: "Electrical Certificate of Compliance",
      project: "Greenfield Residential Estate",
      requestedBy: "James Peterson",
      dueDate: "Tomorrow",
      priority: "Medium",
    },
  ];

  // Mock data for compliance deadlines
  const complianceDeadlines = [
    {
      id: 1,
      title: "NERSA Registration",
      project: "XYZ Industrial Complex",
      dueDate: "May 15, 2023",
      status: "Pending",
    },
    {
      id: 2,
      title: "Municipal Building Plan Consent",
      project: "Sunnyvale Apartments",
      dueDate: "May 20, 2023",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Environmental Impact Assessment",
      project: "Meadowlands Solar Farm",
      dueDate: "June 5, 2023",
      status: "Not Started",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b bg-background">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Solar Documentation System</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search documents..." className="pl-8" />
            </div>
            <Avatar>
              <AvatarImage
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
                alt="User"
              />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container px-4 py-6">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
            </TabsList>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Document
            </Button>
          </div>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Recent Documents */}
              <Card className="col-span-2">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Documents</CardTitle>
                    <CardDescription>
                      Your recently edited documents
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentDocuments.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-10 w-10 text-primary p-2 border rounded-md" />
                          <div>
                            <h3 className="font-medium">{doc.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Badge variant="outline">{doc.type}</Badge>
                              <span>•</span>
                              <span>Updated {doc.updatedAt}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              doc.status === "Completed"
                                ? "secondary"
                                : doc.status === "In Progress"
                                  ? "default"
                                  : "outline"
                            }
                          >
                            {doc.status}
                          </Badge>
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{doc.userAvatar}</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and templates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                    New Feasibility Report
                  </Button>
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                    New Proposal & Quote
                  </Button>
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                    New Compliance Checklist
                  </Button>
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                    New Installation Report
                  </Button>
                  <Button
                    className="w-full justify-start gap-2"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                    New Commissioning Pack
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pending Approvals */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Pending Approvals</CardTitle>
                    <CardDescription>
                      Documents awaiting your review
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Clock className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingApprovals.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div>
                          <h3 className="font-medium">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.project}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs">
                              Requested by: {item.requestedBy}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge
                            variant={
                              item.priority === "High"
                                ? "destructive"
                                : "secondary"
                            }
                          >
                            {item.priority}
                          </Badge>
                          <span className="text-xs font-medium">
                            Due: {item.dueDate}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Compliance Deadlines */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Compliance Deadlines</CardTitle>
                    <CardDescription>
                      Upcoming regulatory requirements
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="icon">
                    <AlertCircle className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {complianceDeadlines.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div>
                          <h3 className="font-medium">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.project}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge
                            variant={
                              item.status === "Pending"
                                ? "default"
                                : item.status === "In Progress"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {item.status}
                          </Badge>
                          <span className="text-xs font-medium">
                            Due: {item.dueDate}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="templates">
            <DocumentTemplateHub />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentWorkspace />
          </TabsContent>

          <TabsContent value="projects">
            <ProjectDashboard />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container flex h-14 items-center justify-between px-4">
          <p className="text-sm text-muted-foreground">
            © 2023 Solar Documentation System. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Help
            </Button>
            <Button variant="ghost" size="sm">
              Privacy
            </Button>
            <Button variant="ghost" size="sm">
              Terms
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
