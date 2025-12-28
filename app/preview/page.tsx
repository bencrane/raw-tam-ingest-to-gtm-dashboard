"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCsvStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Upload, CheckCircle2, ArrowLeft } from "lucide-react";

export default function PreviewPage() {
    const router = useRouter();
    const { data, headers, fileName } = useCsvStore();
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle");

    useEffect(() => {
        if (!data || data.length === 0) {
            router.push("/");
        }
    }, [data, router]);

    const handleProcess = () => {
        setIsProcessing(true);
        setStatus("processing");

        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setStatus("complete");
        }, 2000);
    };

    if (!data || data.length === 0) {
        return null; // Don't render anything while redirecting
    }

    return (
        <div className="container mx-auto py-10 space-y-8 max-w-5xl">
            <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={() => router.push("/")} className="pl-0 hover:pl-2 transition-all">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Upload
                </Button>
            </div>

            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Data Preview</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Reviewing <span className="font-semibold text-foreground">{data.length} records</span> from <span className="font-semibold text-foreground">{fileName}</span>.
                </p>
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Preview Data</CardTitle>
                        <CardDescription>
                            Showing the first 5 rows of your uploaded data.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {headers.map((header) => (
                                            <TableHead key={header} className="whitespace-nowrap border-r last:border-r-0 bg-muted/50">
                                                {header}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {data.slice(0, 5).map((row, index) => (
                                        <TableRow key={index}>
                                            {headers.map((header) => (
                                                <TableCell
                                                    key={`${index}-${header}`}
                                                    className="whitespace-nowrap overflow-hidden max-w-[200px] border-r last:border-r-0 px-4 py-2"
                                                    style={{ textOverflow: 'clip' }}
                                                >
                                                    {row[header]}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="mt-4 text-sm text-muted-foreground text-center">
                            + {data.length > 5 ? data.length - 5 : 0} more records
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Process Data</CardTitle>
                        <CardDescription>
                            Ready to send {data.length} records to the enrichment pipeline?
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center space-x-4">
                            <Button
                                size="lg"
                                onClick={handleProcess}
                                disabled={isProcessing || status === "complete"}
                                className="w-full sm:w-auto"
                            >
                                {isProcessing ? (
                                    <>Processing...</>
                                ) : status === "complete" ? (
                                    <>
                                        <CheckCircle2 className="mr-2 h-4 w-4" /> Processed Successfully
                                    </>
                                ) : (
                                    <>
                                        <Upload className="mr-2 h-4 w-4" /> Start Pipeline
                                    </>
                                )}
                            </Button>

                            {status === "complete" && (
                                <p className="text-sm text-green-600 font-medium animate-in fade-in slide-in-from-left-2">
                                    Data successfully queued for enrichment!
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
