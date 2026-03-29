import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatsGrid({
  items,
}: {
  items: Array<{ label: string; value: string | number; detail?: string }>;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label}>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">{item.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{item.value}</div>
            {item.detail ? <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p> : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
