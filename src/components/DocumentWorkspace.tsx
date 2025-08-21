import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  FileText,
  Upload,
  Download,
  Edit,
  Eye,
  MessageSquare,
  CheckSquare,
  History,
  FileSpreadsheet,
  Plus,
  Trash2,
  Search,
} from "lucide-react";

interface Document {
  id: string;
  title: string;
  type: string;
  status: "draft" | "review" | "approved" | "rejected";
  lastModified: string;
  author: string;
  comments: number;
  version: string;
}

const DocumentWorkspace = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [viewDocumentDialogOpen, setViewDocumentDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(
    null,
  );

  // Mock documents data
  const documents: Document[] = [
    {
      id: "1",
      title: "Commercial Solar PV Feasibility Report",
      type: "Feasibility Report",
      status: "approved",
      lastModified: "2023-06-15",
      author: "John Smith",
      comments: 5,
      version: "1.2",
    },
    {
      id: "2",
      title: "Residential Solar Installation Proposal",
      type: "Proposal",
      status: "draft",
      lastModified: "2023-06-18",
      author: "Jane Doe",
      comments: 2,
      version: "0.9",
    },
    {
      id: "3",
      title: "SANS 10142 Compliance Checklist",
      type: "Compliance Checklist",
      status: "review",
      lastModified: "2023-06-20",
      author: "Robert Johnson",
      comments: 8,
      version: "2.1",
    },
    {
      id: "4",
      title: "Commercial Solar PV Commissioning Pack",
      type: "Commissioning Pack",
      status: "approved",
      lastModified: "2023-06-10",
      author: "Sarah Williams",
      comments: 0,
      version: "1.0",
    },
    {
      id: "5",
      title: "Industrial Solar Installation Report",
      type: "Installation Report",
      status: "rejected",
      lastModified: "2023-06-05",
      author: "Michael Brown",
      comments: 12,
      version: "1.5",
    },
  ];

  const filteredDocuments = documents.filter((doc) => {
    // Filter by tab
    if (activeTab !== "all" && doc.type.toLowerCase() !== activeTab) {
      return false;
    }

    // Filter by search query
    if (
      searchQuery &&
      !doc.title.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  const handleViewDocument = (document: Document) => {
    setSelectedDocument(document);
    setViewDocumentDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return <Badge variant="outline">Draft</Badge>;
      case "review":
        return <Badge variant="secondary">In Review</Badge>;
      case "approved":
        return <Badge variant="default">Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="bg-background p-6 rounded-lg w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Document Workspace
          </h1>
          <p className="text-muted-foreground">
            Manage, edit, and collaborate on your solar project documents
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setUploadDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
          <Button variant="outline">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Import from Excel
          </Button>
          <Button variant="default">
            <Plus className="mr-2 h-4 w-4" />
            Create New
          </Button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <Tabs
          defaultValue="all"
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-[600px]"
        >
          <TabsList>
            <TabsTrigger value="all">All Documents</TabsTrigger>
            <TabsTrigger value="feasibility report">Feasibility</TabsTrigger>
            <TabsTrigger value="proposal">Proposals</TabsTrigger>
            <TabsTrigger value="compliance checklist">Compliance</TabsTrigger>
            <TabsTrigger value="installation report">Installation</TabsTrigger>
            <TabsTrigger value="commissioning pack">Commissioning</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 w-[300px]"
          />
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Documents</CardTitle>
          <CardDescription>
            {filteredDocuments.length} document
            {filteredDocuments.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Modified</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.title}</TableCell>
                    <TableCell>{doc.type}</TableCell>
                    <TableCell>{getStatusBadge(doc.status)}</TableCell>
                    <TableCell>{doc.lastModified}</TableCell>
                    <TableCell>{doc.author}</TableCell>
                    <TableCell>v{doc.version}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDocument(doc)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageSquare className="h-4 w-4" />
                          {doc.comments > 0 && (
                            <span className="ml-1 text-xs">{doc.comments}</span>
                          )}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <History className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredDocuments.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center py-8 text-muted-foreground"
                    >
                      No documents found. Try adjusting your filters or create a
                      new document.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Upload Document Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
            <DialogDescription>
              Upload a document to your workspace. Supported formats: PDF, DOCX,
              XLSX, JPG, PNG.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="title" className="text-sm font-medium">
                Document Title
              </label>
              <Input id="title" placeholder="Enter document title" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="type" className="text-sm font-medium">
                Document Type
              </label>
              <select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select document type</option>
                <option value="Feasibility Report">Feasibility Report</option>
                <option value="Proposal">Proposal</option>
                <option value="Compliance Checklist">
                  Compliance Checklist
                </option>
                <option value="Installation Report">Installation Report</option>
                <option value="Commissioning Pack">Commissioning Pack</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="file" className="text-sm font-medium">
                File
              </label>
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="dropzone-file"
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PDF, DOCX, XLSX, JPG, PNG (MAX. 10MB)
                    </p>
                  </div>
                  <input id="dropzone-file" type="file" className="hidden" />
                </label>
              </div>
            </div>
            <div className="grid gap-2">
              <label htmlFor="description" className="text-sm font-medium">
                Description (Optional)
              </label>
              <Textarea
                id="description"
                placeholder="Add a brief description of this document"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setUploadDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Upload</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Document Dialog */}
      <Dialog
        open={viewDocumentDialogOpen}
        onOpenChange={setViewDocumentDialogOpen}
      >
        <DialogContent className="sm:max-w-[900px] h-[80vh]">
          <DialogHeader>
            <DialogTitle>{selectedDocument?.title}</DialogTitle>
            <DialogDescription>
              {selectedDocument?.type} • Version {selectedDocument?.version} •
              Last modified on {selectedDocument?.lastModified}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{selectedDocument?.type}</Badge>
                {getStatusBadge(selectedDocument?.status || "")}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Comment
                </Button>
                <Button variant="outline" size="sm">
                  <CheckSquare className="mr-2 h-4 w-4" />
                  Sign
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>
            <Separator className="my-2" />
            <div className="flex-1 bg-muted/30 rounded-md flex items-center justify-center">
              <div className="text-center">
                <FileText className="h-16 w-16 mx-auto text-muted-foreground" />
                <p className="mt-2 text-muted-foreground">
                  Document preview would appear here
                </p>
                <p className="text-sm text-muted-foreground">
                  This is a placeholder for the actual document viewer
                </p>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-medium">
                  Author: {selectedDocument?.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  Created on: {selectedDocument?.lastModified}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setViewDocumentDialogOpen(false)}
                >
                  Close
                </Button>
                <Button>
                  <History className="mr-2 h-4 w-4" />
                  Version History
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DocumentWorkspace;
