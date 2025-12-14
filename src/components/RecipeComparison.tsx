import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { BookOpen, Sparkles } from 'lucide-react';

interface RecipeStep {
  step: number;
  instruction: string;
  time?: string;
}

interface Recipe {
  title: string;
  servings: number;
  totalTime: string;
  ingredients: { name: string; amount: string }[];
  steps: RecipeStep[];
}

interface RecipeComparisonProps {
  original: Recipe;
  adapted: Recipe;
  substitutions: number;
}

export function RecipeComparison({ original, adapted, substitutions }: RecipeComparisonProps) {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Original Recipe */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="size-5 text-primary" />
          <h3>정통 레시피</h3>
        </div>

        <div className="mb-4">
          <h4>{original.title}</h4>
          <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
            <span>{original.servings}인분</span>
            <span>총 {original.totalTime}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-2">재료</p>
            <ScrollArea className="h-48 pr-4">
              <div className="space-y-1">
                {original.ingredients.map((ing, idx) => (
                  <div key={idx} className="flex justify-between text-sm py-1 border-b border-border/50">
                    <span>{ing.name}</span>
                    <span className="text-muted-foreground">{ing.amount}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          <div>
            <p className="mb-2">조리법</p>
            <ScrollArea className="h-64 pr-4">
              <div className="space-y-3">
                {original.steps.map((step) => (
                  <div key={step.step} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{step.instruction}</p>
                      {step.time && (
                        <span className="text-xs text-muted-foreground">{step.time}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </Card>

      {/* Adapted Recipe */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="size-5 text-primary" />
          <h3>Make Tonight 버전</h3>
          <Badge variant="default" className="ml-auto">
            {substitutions}개 대체
          </Badge>
        </div>

        <div className="mb-4">
          <h4>{adapted.title}</h4>
          <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
            <span>{adapted.servings}인분</span>
            <span>총 {adapted.totalTime}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-2">재료 (오늘 버전)</p>
            <ScrollArea className="h-48 pr-4">
              <div className="space-y-1">
                {adapted.ingredients.map((ing, idx) => (
                  <div key={idx} className="flex justify-between text-sm py-1 border-b border-border/50">
                    <span>{ing.name}</span>
                    <span className="text-muted-foreground">{ing.amount}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          <div>
            <p className="mb-2">조리법 (조정됨)</p>
            <ScrollArea className="h-64 pr-4">
              <div className="space-y-3">
                {adapted.steps.map((step) => (
                  <div key={step.step} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{step.instruction}</p>
                      {step.time && (
                        <span className="text-xs text-muted-foreground">{step.time}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </Card>
    </div>
  );
}
