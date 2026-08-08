import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function SidebarHeader() {
    return (
        <div className="flex h-20 items-center border-b px-6 py-6">
            <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 rounded-xl">
                    <AvatarFallback className="rounded-xl bg-primary text-primary-foreground font-semibold">
                        PC
                    </AvatarFallback>
                </Avatar>

                <div>
                    <h2 className="text-base font-semibold tracking-tight">
                        Placement Companion
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Career Dashboard
                    </p>
                </div>
            </div>
        </div>
    );
}