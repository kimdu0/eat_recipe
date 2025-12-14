import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Plus, Package } from 'lucide-react';

interface PantryManagerProps {
  ingredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
}

export function PantryManager({ ingredients, onIngredientsChange }: PantryManagerProps) {
  const [input, setInput] = useState('');

  const addIngredient = () => {
    if (input.trim() && !ingredients.includes(input.trim())) {
      onIngredientsChange([...ingredients, input.trim()]);
      setInput('');
    }
  };

  const removeIngredient = (ingredient: string) => {
    onIngredientsChange(ingredients.filter(i => i !== ingredient));
  };

  const commonIngredients = [
    '소금', '후추', '설탕', '식용유', '간장', '참기름', '마늘', '양파',
    '계란', '밀가루', '버터', '우유', '올리브유', '식초'
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Package className="size-5" />
        <h3>내 식재료 (Pantry 모드)</h3>
      </div>
      
      <p className="text-muted-foreground mb-4">집에 있는 재료를 입력하세요</p>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="재료 입력 (예: 베이컨, 파마산 치즈)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addIngredient()}
        />
        <Button onClick={addIngredient} size="icon" disabled={!input.trim()}>
          <Plus className="size-4" />
        </Button>
      </div>

      {ingredients.length > 0 && (
        <div className="mb-4">
          <p className="mb-2">선택된 재료:</p>
          <div className="flex flex-wrap gap-2">
            {ingredients.map((ingredient) => (
              <Badge key={ingredient} variant="secondary" className="gap-1 pr-1">
                {ingredient}
                <button
                  onClick={() => removeIngredient(ingredient)}
                  className="ml-1 hover:bg-background/50 rounded-full p-0.5"
                >
                  <X className="size-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="mb-2">자주 사용하는 재료:</p>
        <div className="flex flex-wrap gap-2">
          {commonIngredients.map((ingredient) => (
            <Button
              key={ingredient}
              variant={ingredients.includes(ingredient) ? "default" : "outline"}
              size="sm"
              onClick={() => {
                if (ingredients.includes(ingredient)) {
                  removeIngredient(ingredient);
                } else {
                  onIngredientsChange([...ingredients, ingredient]);
                }
              }}
            >
              {ingredient}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}
