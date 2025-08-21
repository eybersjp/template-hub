import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  FileText,
  FileCheck,
  FilePlus,
  Settings,
  Download,
  Edit,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TemplateProps {
  id: string;
  title: string;
  description: string;
  category: string;
  lastUpdated: string;
  thumbnailUrl?: string;
  popular?: boolean;
}

const DocumentTemplateHub = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock template data
  const templates: TemplateProps[] = [
    {
      id: "1",
      title: "Feasibility Report",
      description:
        "Comprehensive site assessment and system viability analysis",
      category: "feasibility",
      lastUpdated: "2023-10-15",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1618044733300-9472054094ee?w=800&q=80",
      popular: true,
    },
    {
      id: "2",
      title: "Commercial Proposal",
      description:
        "Detailed commercial solar system proposal with ROI analysis",
      category: "proposal",
      lastUpdated: "2023-11-02",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80",
      popular: true,
    },
    {
      id: "3",
      title: "Residential Proposal",
      description: "Residential solar system proposal with financing options",
      category: "proposal",
      lastUpdated: "2023-11-05",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    },
    {
      id: "4",
      title: "SANS Compliance Checklist",
      description: "South African National Standards compliance verification",
      category: "compliance",
      lastUpdated: "2023-09-28",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
    },
    {
      id: "5",
      title: "SSEG Registration Form",
      description: "Small-Scale Embedded Generation registration documentation",
      category: "compliance",
      lastUpdated: "2023-10-10",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    },
    {
      id: "6",
      title: "NRS 097 Compliance Report",
      description: "Grid connection standard compliance documentation",
      category: "compliance",
      lastUpdated: "2023-09-15",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    },
    {
      id: "7",
      title: "Installation Report",
      description: "Detailed solar system installation documentation",
      category: "installation",
      lastUpdated: "2023-10-22",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1611365892117-00d23f8302c1?w=800&q=80",
    },
    {
      id: "8",
      title: "Commissioning Pack",
      description: "Complete system commissioning and handover documentation",
      category: "commissioning",
      lastUpdated: "2023-10-30",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&q=80",
      popular: true,
    },
    {
      id: "9",
      title: "O&M Manual Template",
      description: "Operations and maintenance documentation for solar systems",
      category: "commissioning",
      lastUpdated: "2023-09-20",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?w=800&q=80",
    },
  ];

  // Filter templates based on search query and selected category
  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle template selection
  const handleTemplateSelect = (templateId: string) => {
    console.log(`Selected template: ${templateId}`);
    // Navigate to template editor or open template preview
  };

  // Handle create new template
  const handleCreateTemplate = () => {
    console.log("Creating new template");
    // Navigate to template creation page
  };

  return (
    <div className="w-full bg-background p-6">
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Document Template Hub</h1>
            <p className="text-muted-foreground mt-1">
              Browse, customize, and create document templates for your solar
              projects
            </p>
          </div>
          <Button onClick={handleCreateTemplate}>
            <FilePlus className="mr-2 h-4 w-4" />
            Create Template
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        <Tabs defaultValue="all" onValueChange={setSelectedCategory}>
          <TabsList className="grid grid-cols-6 w-full max-w-3xl">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="feasibility">Feasibility</TabsTrigger>
            <TabsTrigger value="proposal">Proposals</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
            <TabsTrigger value="installation">Installation</TabsTrigger>
            <TabsTrigger value="commissioning">Commissioning</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">Popular Templates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates
                  .filter((template) => template.popular)
                  .map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onSelect={handleTemplateSelect}
                    />
                  ))}
              </div>
            </div>

            <Separator className="my-6" />

            <h2 className="text-xl font-semibold mb-4">All Templates</h2>
            <ScrollArea className="h-[500px] pr-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onSelect={handleTemplateSelect}
                  />
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {[
            "feasibility",
            "proposal",
            "compliance",
            "installation",
            "commissioning",
          ].map((category) => (
            <TabsContent key={category} value={category} className="mt-6">
              <ScrollArea className="h-[600px] pr-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTemplates.map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onSelect={handleTemplateSelect}
                    />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

interface TemplateCardProps {
  template: TemplateProps;
  onSelect: (id: string) => void;
}

const TemplateCard = ({ template, onSelect }: TemplateCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-40 w-full overflow-hidden bg-muted">
        {template.thumbnailUrl ? (
          <img
            src={template.thumbnailUrl}
            alt={template.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <FileText className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        {template.popular && (
          <Badge className="absolute top-2 right-2 bg-primary">Popular</Badge>
        )}
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{template.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {template.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-xs text-muted-foreground">
          Last updated: {template.lastUpdated}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between pt-0">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSelect(template.id)}
        >
          <FileCheck className="mr-2 h-4 w-4" />
          Use Template
        </Button>
        <Button variant="ghost" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          Preview
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DocumentTemplateHub;
