import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { X, Plus, Search, Flame, Store } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface MyIngredientsScreenProps {
  ingredients: string[];
  onAddIngredient: (ingredient: string) => Promise<void> | void;
  onRemoveIngredient: (ingredient: string) => Promise<void> | void;
}

export function MyIngredientsScreen({
  ingredients,
  onAddIngredient,
  onRemoveIngredient,
}: MyIngredientsScreenProps) {
  const [newIngredient, setNewIngredient] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const popularIngredients = [
    '대파',
    '고추',
    '된장',
    '고추장',
    '간장',
    '참기름',
    '설탕',
    '식초',
    '밀가루',
    '우유',
    '버터',
    '치즈',
  ];

  const handleAdd = async () => {
    if (!newIngredient.trim() || ingredients.includes(newIngredient.trim())) return;
    await onAddIngredient(newIngredient.trim());
    setNewIngredient('');
  };

  const handleRemove = async (ingredient: string) => {
    await onRemoveIngredient(ingredient);
  };

  const handleAddPopular = async (ingredient: string) => {
    if (!ingredients.includes(ingredient)) {
      await onAddIngredient(ingredient);
    }
  };

  const filteredIngredients = ingredients.filter((i) =>
    i.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-orange-50 via-white to-amber-50 pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-xl">내 재료</h1>
          <p className="text-sm text-muted-foreground">
            집에 있는 재료를 관리하세요
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Info Banner */}
        <Card className="p-4 bg-gradient-to-r from-orange-100 to-amber-100 border-orange-200">
          <div className="flex items-start gap-3">
            <Store className="size-5 text-orange-600 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm text-orange-900">
                💡 매장 및 배달 서비스는 마이페이지에서 설정하세요!
              </p>
              <p className="text-xs text-orange-700">
                선택한 매장에서 구매 가능한 대체 재료를 우선적으로 추천해드려요
              </p>
            </div>
          </div>
        </Card>

        {/* Add New Ingredient */}
        <Card className="p-4 bg-white shadow-md">
          <div className="space-y-3">
            <h3>재료 추가</h3>
            <div className="flex gap-2">
              <Input
                placeholder="예: 김치, 돼지고기, 두부..."
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                className="flex-1"
              />
              <Button onClick={handleAdd} disabled={!newIngredient.trim()}>
                <Plus className="size-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Popular Ingredients */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Flame className="size-5 text-orange-500" />
            <h3>자주 사용하는 재료</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {popularIngredients.map((ingredient) => (
              <Badge
                key={ingredient}
                variant={ingredients.includes(ingredient) ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/90 transition-colors"
                onClick={() => handleAddPopular(ingredient)}
              >
                {ingredient}
                {ingredients.includes(ingredient) && ' ✓'}
              </Badge>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="재료 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* My Ingredients List */}
        <Card className="p-4 bg-white shadow-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3>내 재료 목록</h3>
              <Badge variant="secondary">{ingredients.length}개</Badge>
            </div>
            <ScrollArea className="h-[400px]">
              <div className="space-y-2 pr-4">
                {filteredIngredients.length > 0 ? (
                  filteredIngredients.map((ingredient) => (
                    <div
                      key={ingredient}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <span>{ingredient}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemove(ingredient)}
                        className="size-8 hover:bg-destructive/10 hover:text-destructive"
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    {searchQuery ? '검색 결과가 없습니다' : '재료를 추가해주세요'}
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-white border-orange-100">
            <div className="text-center space-y-1">
              <p className="text-2xl">{ingredients.length}</p>
              <p className="text-sm text-muted-foreground">등록된 재료</p>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-amber-50 to-white border-amber-100">
            <div className="text-center space-y-1">
              <p className="text-2xl">~</p>
              <p className="text-sm text-muted-foreground">가능한 레시피</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
