import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="border-b bg-background">
            <div className="flex h-16 items-center px-4 container mx-auto">
                <Link href="/" className="font-bold text-xl mr-8">
                    Apollo Pipeline
                </Link>
                <div className="flex items-center space-x-6 text-sm font-medium">
                    <Link href="/dashboard" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Dashboard
                    </Link>
                    <Link href="/settings" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Settings
                    </Link>
                </div>
                <div className="ml-auto flex items-center space-x-4">
                    <Button>Get Started</Button>
                </div>
            </div>
        </nav>
    );
}
