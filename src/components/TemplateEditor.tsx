import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  ChevronDown,
  FileText,
  Plus,
  Save,
  Trash2,
  Type,
  Wand2,
} from "lucide-react";

interface TemplateEditorProps {
  templateId?: string;
  templateName?: string;
  templateType?: string;
  templateContent?: string;
  onSave?: (template: any) => void;
  onCancel?: () => void;
}

const TemplateEditor = ({
  templateId = "",
  templateName = "New Template",
  templateType = "Commissioning Pack",
  templateContent = "",
  onSave = () => {},
  onCancel = () => {},
}: TemplateEditorProps) => {
  const [name, setName] = useState(templateName);
  const [type, setType] = useState(templateType);
  const [content, setContent] = useState(templateContent);
  const [activeTab, setActiveTab] = useState("edit");
  const [aiSuggestion, setAiSuggestion] = useState("");

  const templateTypes = [
    "Feasibility Report",
    "Proposal & Quote",
    "Compliance Checklist",
    "Installation Report",
    "Commissioning Pack",
  ];

  const handleSave = () => {
    if (!name.trim()) {
      alert("Please enter a template name");
      return;
    }
    if (!content.trim()) {
      alert("Please enter template content");
      return;
    }

    const templateData = {
      id: templateId || `template_${Date.now()}`,
      name: name.trim(),
      type,
      content: content.trim(),
      lastUpdated: new Date().toISOString(),
    };

    console.log("Saving template:", templateData);
    onSave(templateData);

    // Show success message
    alert(`Template "${name}" saved successfully!`);
  };

  const handleAiAssist = () => {
    // Generate AI suggestions based on template type
    let suggestion = "";

    switch (type) {
      case "Feasibility Report":
        suggestion = `# ${type}\n\n## Executive Summary\n- Project overview\n- Key findings\n- Recommendations\n\n## Site Assessment\n- Location: [Site Address]\n- Roof condition: [Assessment]\n- Shading analysis: [Results]\n- Structural capacity: [Assessment]\n\n## Technical Analysis\n- Available roof area: [Area] m²\n- Optimal system size: [Size] kW\n- Expected annual generation: [Generation] kWh\n- Performance ratio: [Ratio]%\n\n## Financial Analysis\n- System cost: R[Amount]\n- Payback period: [Years] years\n- 25-year savings: R[Amount]\n- ROI: [Percentage]%`;
        break;
      case "Proposal & Quote":
        suggestion = `# ${type}\n\n## Client Information\n- Client Name: [Client Name]\n- Contact Person: [Contact]\n- Project Address: [Address]\n- Phone: [Phone Number]\n- Email: [Email Address]\n\n## System Specifications\n- System Size: [Size] kW\n- PV Modules: [Module Brand & Model] x [Quantity]\n- Inverters: [Inverter Brand & Model] x [Quantity]\n- Mounting System: [Mounting Type]\n- Monitoring System: [Monitoring Solution]\n\n## Financial Summary\n- System Price: R[Amount] (Incl. VAT)\n- Installation: R[Amount]\n- Total Investment: R[Amount]\n- Monthly Savings: R[Amount]\n- Payback Period: [Years] years`;
        break;
      case "Compliance Checklist":
        suggestion = `# ${type}\n\n## Pre-Installation Compliance\n- [ ] Municipal building plan approval\n- [ ] Electrical CoC application submitted\n- [ ] SSEG registration initiated\n- [ ] Structural engineer certificate\n- [ ] Electrical single line diagram approved\n\n## Installation Compliance\n- [ ] SANS 10142-1 compliance\n- [ ] NRS 097-2-1 compliance\n- [ ] Earthing system installed\n- [ ] AC/DC isolators installed\n- [ ] Surge protection devices installed\n\n## Post-Installation Compliance\n- [ ] Electrical CoC issued\n- [ ] SSEG registration completed\n- [ ] Municipality notification\n- [ ] Insurance notification\n- [ ] Warranty documentation provided`;
        break;
      case "Installation Report":
        suggestion = `# ${type}\n\n## Project Details\n- Client: [Client Name]\n- Installation Date: [Date]\n- System Size: [Size] kW\n- Installer: [Company Name]\n- Installation Team: [Team Members]\n\n## Equipment Installed\n- PV Modules: [Details]\n- Inverters: [Details]\n- Mounting System: [Details]\n- Monitoring: [Details]\n- Protection Devices: [Details]\n\n## Installation Process\n- Site preparation completed: [Date]\n- Mounting system installed: [Date]\n- Modules installed: [Date]\n- Electrical connections completed: [Date]\n- System commissioning: [Date]\n\n## Quality Checks\n- [ ] All connections secure\n- [ ] Earthing verified\n- [ ] Insulation resistance tested\n- [ ] System performance verified`;
        break;
      case "Commissioning Pack":
        suggestion = `# ${type}\n\n## System Information\n- Client: [Client Name]\n- System Size: [Size] kW\n- Commissioning Date: [Date]\n- Commissioned by: [Engineer Name]\n\n## Pre-Commissioning Checks\n- [ ] Visual inspection completed\n- [ ] Mechanical installation verified\n- [ ] Electrical connections checked\n- [ ] Safety systems verified\n\n## Performance Testing\n- String voltage measurements: [Results]\n- Insulation resistance: [Results]\n- Earth continuity: [Results]\n- System performance: [Results]\n\n## Documentation Handover\n- [ ] Operation manual provided\n- [ ] Warranty certificates\n- [ ] Maintenance schedule\n- [ ] Emergency contact details\n- [ ] System monitoring access\n\n## Sign-off\n- Client signature: ________________\n- Date: ________________\n- Engineer signature: ________________`;
        break;
      default:
        suggestion = `# ${type}\n\n## Project Information\n- Client Name: [Client Name]\n- Project Address: [Project Address]\n- System Size: [System Size] kW\n\n## Technical Specifications\n- PV Modules: [Module Type] x [Quantity]\n- Inverters: [Inverter Type] x [Quantity]\n- Mounting System: [Mounting System Type]\n\n## Compliance Documentation\n- Electrical CoC\n- SSEG Registration\n- Structural Certificate`;
    }

    setAiSuggestion(suggestion);
  };

  const insertAiSuggestion = () => {
    setContent(content + "\n\n" + aiSuggestion);
    setAiSuggestion("");
  };

  return (
    <div className="bg-background w-full h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Template Editor</h2>
          <Badge variant="outline" className="ml-2">
            {type}
          </Badge>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" /> Save Template
          </Button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
          <div className="md:col-span-2 flex flex-col h-full">
            <Card className="flex-1 flex flex-col overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="space-y-2 w-full">
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Template Name"
                      className="text-lg font-semibold h-10"
                    />
                    <div className="flex items-center space-x-2">
                      <Select value={type} onValueChange={setType}>
                        <SelectTrigger className="w-[240px]">
                          <SelectValue placeholder="Select template type" />
                        </SelectTrigger>
                        <SelectContent>
                          {templateTypes.map((templateType) => (
                            <SelectItem key={templateType} value={templateType}>
                              {templateType}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={handleAiAssist}
                            >
                              <Wand2 className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Get AI suggestions</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="flex-1 p-0 overflow-hidden">
                <Tabs
                  value={activeTab}
                  onValueChange={setActiveTab}
                  className="flex flex-col h-full"
                >
                  <div className="px-4 pt-2">
                    <TabsList>
                      <TabsTrigger value="edit">Edit</TabsTrigger>
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                    </TabsList>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <TabsContent
                      value="edit"
                      className="h-full m-0 data-[state=active]:flex data-[state=active]:flex-col"
                    >
                      <ScrollArea className="flex-1">
                        <div className="p-4">
                          <Textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Enter template content here...\n\nExample:\n## Project Information\n- Client Name: [Client Name]\n- Project Address: [Project Address]\n- System Size: [System Size] kW\n\n## Technical Specifications\n- PV Modules: [Module Type] x [Quantity]\n- Inverters: [Inverter Type] x [Quantity]"
                            className="min-h-[500px] font-mono resize-none"
                          />
                        </div>
                      </ScrollArea>
                    </TabsContent>
                    <TabsContent
                      value="preview"
                      className="h-full m-0 data-[state=active]:flex data-[state=active]:flex-col"
                    >
                      <ScrollArea className="flex-1">
                        <div className="p-6 max-w-none bg-white">
                          {content ? (
                            <div className="prose prose-sm max-w-none">
                              {content.split("\n").map((line, index) => {
                                if (line.startsWith("## ")) {
                                  return (
                                    <h2
                                      key={index}
                                      className="text-xl font-bold mt-6 mb-3 text-gray-900"
                                    >
                                      {line.replace("## ", "")}
                                    </h2>
                                  );
                                }
                                if (line.startsWith("# ")) {
                                  return (
                                    <h1
                                      key={index}
                                      className="text-2xl font-bold mt-8 mb-4 text-gray-900"
                                    >
                                      {line.replace("# ", "")}
                                    </h1>
                                  );
                                }
                                if (line.startsWith("- ")) {
                                  return (
                                    <li key={index} className="ml-4 mb-1">
                                      {line.replace("- ", "")}
                                    </li>
                                  );
                                }
                                if (line.trim() === "") {
                                  return <br key={index} />;
                                }
                                return (
                                  <p key={index} className="mb-2">
                                    {line}
                                  </p>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="text-center py-12">
                              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                              <div className="text-muted-foreground italic">
                                No content to preview
                              </div>
                              <p className="text-sm text-muted-foreground mt-2">
                                Start typing in the Edit tab to see your
                                template preview
                              </p>
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </TabsContent>
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col space-y-4">
            <Card className="flex-1">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Type className="mr-2 h-5 w-5" />
                  Template Sections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      setContent(
                        content +
                          (content ? "\n\n" : "") +
                          "## Project Information\n- Client Name: [Client Name]\n- Project Address: [Address]\n- System Size: [Size] kW\n",
                      )
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" /> Project Information
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      setContent(
                        content +
                          (content ? "\n\n" : "") +
                          "## Technical Specifications\n- PV Modules: [Module Type] x [Quantity]\n- Inverters: [Inverter Type] x [Quantity]\n- Mounting System: [Type]\n",
                      )
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" /> Technical Specifications
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      setContent(
                        content +
                          (content ? "\n\n" : "") +
                          "## Compliance Documentation\n- [ ] Electrical CoC\n- [ ] SSEG Registration\n- [ ] Structural Certificate\n- [ ] Municipal Approval\n",
                      )
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" /> Compliance Documentation
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      setContent(
                        content +
                          (content ? "\n\n" : "") +
                          "## Installation Details\n- Installation Date: [Date]\n- Installation Team: [Team]\n- Weather Conditions: [Conditions]\n- Special Notes: [Notes]\n",
                      )
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" /> Installation Details
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      setContent(
                        content +
                          (content ? "\n\n" : "") +
                          "## Commissioning Checklist\n- [ ] Visual inspection completed\n- [ ] Electrical testing completed\n- [ ] Performance verification\n- [ ] Documentation handover\n",
                      )
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" /> Commissioning Checklist
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      setContent(
                        content +
                          (content ? "\n\n" : "") +
                          "## Handover Documentation\n- [ ] Operation manual provided\n- [ ] Warranty certificates\n- [ ] Maintenance schedule\n- [ ] Emergency contacts\n",
                      )
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" /> Handover Documentation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {aiSuggestion && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <Wand2 className="mr-2 h-5 w-5" />
                    AI Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[200px]">
                    <div className="whitespace-pre-wrap text-sm">
                      {aiSuggestion}
                    </div>
                  </ScrollArea>
                  <div className="flex items-center justify-end mt-4 space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setAiSuggestion("")}
                    >
                      <Trash2 className="mr-2 h-4 w-4" /> Discard
                    </Button>
                    <Button size="sm" onClick={insertAiSuggestion}>
                      <Check className="mr-2 h-4 w-4" /> Insert
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateEditor;
