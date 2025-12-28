"use client";

import { useState } from "react";
import Papa from "papaparse";
import { useRouter } from "next/navigation";
import { useCsvStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileUp, CheckCircle2 } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { setCsvData } = useCsvStore();
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    setFileName(file.name);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data.length > 0) {
          setCsvData(
            results.data as any[],
            Object.keys(results.data[0] as object),
            file.name
          );
          router.push("/preview");
        }
      },
      error: (error) => {
        console.error("Error parsing CSV:", error);
      },
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "text/csv") {
      processFile(file);
    } else if (file) {
      alert("Please upload a CSV file.");
    }
  };

  return (
    <div className="container mx-auto py-10 space-y-8 max-w-5xl">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Apollo CSV Processor</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Upload your Apollo.io export to get started.
        </p>
      </div>

      <div className="grid gap-6 max-w-2xl mx-auto w-full">
        <Card
          className={`transition-colors border-2 border-dashed ${isDragging ? "border-primary bg-primary/5" : "border-border"
            }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <CardHeader>
            <CardTitle>Upload CSV</CardTitle>
            <CardDescription>
              Drag and drop your Apollo.io export file here, or click to browse.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center space-y-4 py-8">
              <div className="p-4 rounded-full bg-muted">
                <FileUp className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm font-medium">
                  Drag & drop or Click to Browse
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports .csv files
                </p>
              </div>
              <Input
                id="csv_upload"
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button variant="outline" onClick={() => document.getElementById("csv_upload")?.click()}>
                Select File
              </Button>
            </div>
            {fileName && (
              <div className="mt-4 flex items-center justify-center text-sm text-green-600 font-medium">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Selected: {fileName}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
