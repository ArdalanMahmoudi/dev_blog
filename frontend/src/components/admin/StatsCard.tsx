import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

type StatsCardProps = {
  title: string;
  value: number | string;
  icon: LucideIcon;
};

function StatsCard({ title, value, icon: Icon }: StatsCardProps) {
  return (
    <Card className="overflow-hidden border-border/70 shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="flex items-center justify-between p-5">

        {/* Content */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>

          <h3 className="text-3xl font-semibold tracking-tight tabular-nums">
            {value}
          </h3>
        </div>

        {/* Icon */}
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-6" />
        </div>

      </CardContent>
    </Card>
  );
}

export default StatsCard;