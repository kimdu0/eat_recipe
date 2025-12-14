import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ArrowRight, AlertCircle } from 'lucide-react';

interface Adjustment {
  ingredient: string;
  change: string;
}

interface SubstitutionCardProps {
  original: string;
  substitute: string;
  similarity: number;
  adjustments: Adjustment[];
  notes?: string;
  authenticity?: 'high' | 'medium' | 'low';
}

export function SubstitutionCard({
  original,
  substitute,
  similarity,
  adjustments,
  notes,
  authenticity = 'medium'
}: SubstitutionCardProps) {
  const getAuthenticityBadge = () => {
    switch (authenticity) {
      case 'high':
        return <Badge variant="default" className="bg-green-500">정통성 높음</Badge>;
      case 'medium':
        return <Badge variant="secondary">정통성 보통</Badge>;
      case 'low':
        return <Badge variant="outline">정통성 낮음</Badge>;
    }
  };

  const getSimilarityColor = () => {
    if (similarity >= 80) return 'bg-green-500';
    if (similarity >= 60) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 flex-1">
          <span className="px-3 py-1 bg-muted rounded">{original}</span>
          <ArrowRight className="size-4 text-muted-foreground flex-shrink-0" />
          <span className="px-3 py-1 bg-primary/10 rounded">{substitute}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span>유사도</span>
            <span>{similarity}%</span>
          </div>
          <Progress value={similarity} className="h-2" indicatorClassName={getSimilarityColor()} />
        </div>

        <div className="flex gap-2">
          {getAuthenticityBadge()}
        </div>

        {adjustments.length > 0 && (
          <div className="space-y-1">
            <p className="text-sm">조정 사항:</p>
            <div className="space-y-1">
              {adjustments.map((adj, idx) => (
                <div key={idx} className="text-sm bg-muted/50 px-2 py-1 rounded">
                  <span className="text-muted-foreground">{adj.ingredient}:</span> {adj.change}
                </div>
              ))}
            </div>
          </div>
        )}

        {notes && (
          <div className="flex gap-2 text-sm bg-blue-50 dark:bg-blue-950/20 p-2 rounded">
            <AlertCircle className="size-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <p className="text-blue-700 dark:text-blue-300">{notes}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
