import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import {
  ChevronLeft,
  Share2,
  Bookmark,
  ShoppingCart,
  CheckCircle2,
  AlertCircle,
  Users,
  TrendingUp,
  Timer,
  Link2,
} from 'lucide-react';
import { type RecipeAnalysis } from '../services/api';

interface RecipeResultScreenProps {
  result: RecipeAnalysis | null;
  onBack: () => void;
  onShowReviews: () => void;
}

export function RecipeResultScreen({ result, onBack, onShowReviews }: RecipeResultScreenProps) {
  const [savedRecipe, setSavedRecipe] = useState(false);

  if (!result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 pb-20">
        <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
          <div className="max-w-md mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ChevronLeft className="size-5" />
              </Button>
              <h1 className="text-lg">레시피 결과</h1>
              <div className="w-10" />
            </div>
          </div>
        </div>
        <div className="max-w-md mx-auto px-4 py-8">
          <Card className="p-6 text-center space-y-3">
            <p className="text-lg font-semibold">아직 분석된 레시피가 없어요</p>
            <p className="text-sm text-muted-foreground">
              홈에서 링크나 텍스트를 입력해 대체 레시피를 받아보세요.
            </p>
            <Button onClick={onBack} className="w-full">
              홈으로 가기
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const { original, adapted, shoppingList, community, similarity, sourceKind } = result;
  const shoppingTotal = shoppingList.reduce(
    (sum, item) => sum + (item.stores[0]?.price || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ChevronLeft className="size-5" />
            </Button>
            <h1 className="text-lg">레시피 결과</h1>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Share2 className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSavedRecipe(!savedRecipe)}
              >
                <Bookmark className={`size-5 ${savedRecipe ? 'fill-foreground' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-4">
        <Tabs defaultValue="adapted" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="original">정통 레시피</TabsTrigger>
            <TabsTrigger value="adapted" className="gap-2">
              오늘의 레시피
              <Badge variant="secondary" className="text-xs">
                추천
              </Badge>
            </TabsTrigger>
          </TabsList>

          {/* Original Recipe */}
          <TabsContent value="original" className="space-y-4">
            <Card className="p-5 bg-white shadow-lg">
              <div className="space-y-4">
                <div>
                  <h2>{original.title}</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline">{original.servings}인분</Badge>
                    <Badge variant="outline">{original.totalTime}</Badge>
                    <Badge variant="outline">{original.difficulty}</Badge>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <Link2 className="size-4" />
                    <span>{result.inputType === 'url' ? '링크 기반 분석' : '텍스트 분석'}</span>
                    <span className="px-2 py-1 rounded-full bg-orange-100 text-orange-700 text-xs">
                      {sourceKind === 'video'
                        ? '영상'
                        : sourceKind === 'blog'
                        ? '블로그'
                        : '텍스트'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3>재료</h3>
                  <div className="space-y-2">
                    {original.ingredients.map((ing, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-2 border-b last:border-0"
                      >
                        <span className={!ing.available ? 'text-muted-foreground' : ''}>
                          {ing.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{ing.amount}</span>
                          {ing.available ? (
                            <CheckCircle2 className="size-4 text-green-500" />
                          ) : (
                            <AlertCircle className="size-4 text-orange-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3>조리 과정</h3>
                  <ScrollArea className="h-64">
                    <div className="space-y-3 pr-4">
                      {original.steps.map((step, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm">
                            {i + 1}
                          </div>
                          <p className="text-sm flex-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Adapted Recipe */}
          <TabsContent value="adapted" className="space-y-4">
            {/* Summary Card */}
            <Card className="p-5 bg-gradient-to-br from-orange-50 to-white border-orange-200">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h2>{adapted.title}</h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline">{adapted.servings}인분</Badge>
                      <Badge variant="outline">{adapted.totalTime}</Badge>
                      <Badge className="bg-green-500">{adapted.difficulty}</Badge>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg">
                    {similarity}%
                  </Badge>
                </div>

                <div className="p-3 bg-white/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">✨ {adapted.summary}</p>
                </div>
              </div>
            </Card>

            {/* Substitutions */}
            <Card className="p-5 bg-white shadow-lg">
              <h3 className="mb-3">재료 대체</h3>
              <div className="space-y-3">
                {adapted.ingredients
                  .filter((ing) => ing.substitute)
                  .map((ing, i) => (
                    <div
                      key={i}
                      className="p-3 bg-orange-50/50 rounded-lg border border-orange-100"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm">
                          <span className="line-through text-muted-foreground">
                            {ing.substitute}
                          </span>
                          <span className="mx-2">→</span>
                          <span className="font-medium">{ing.name}</span>
                        </div>
                        <Badge variant="secondary">{ing.similarity}%</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{ing.amount}</p>
                      {ing.note && (
                        <p className="text-xs text-orange-700 mt-1">{ing.note}</p>
                      )}
                    </div>
                  ))}
                {!adapted.ingredients.some((ing) => ing.substitute) && (
                  <p className="text-sm text-muted-foreground">대체가 필요 없는 재료 구성이에요.</p>
                )}
              </div>
            </Card>

            {/* Adjustments */}
            <Card className="p-5 bg-white shadow-lg">
              <h3 className="mb-3">조정 사항</h3>
              <div className="space-y-2">
                {adapted.adjustments.length ? (
                  adapted.adjustments.map((adj, i) => (
                    <div key={i} className="flex items-start gap-3 py-2">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          adj.type === 'decrease'
                            ? 'bg-blue-100 text-blue-600'
                            : adj.type === 'increase'
                            ? 'bg-orange-100 text-orange-600'
                            : 'bg-green-100 text-green-600'
                        }`}
                      >
                        {adj.type === 'decrease'
                          ? '↓'
                          : adj.type === 'increase'
                          ? '↑'
                          : '+'}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          {adj.ingredient} {adj.amount}
                        </p>
                        <p className="text-xs text-muted-foreground">{adj.reason}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">추가 조정이 필요 없어요.</p>
                )}
              </div>
            </Card>

            {/* Steps */}
            <Card className="p-5 bg-white shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <h3>조리 과정</h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Timer className="size-4" />
                  <span>예상 {adapted.totalTime}</span>
                </div>
              </div>
              <ScrollArea className="h-64">
                <div className="space-y-3 pr-4">
                  {adapted.steps.map((step, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                        {i + 1}
                      </div>
                      <p className="text-sm flex-1">{step}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </Card>

            {/* Community Stats */}
            <Card className="p-5 bg-gradient-to-br from-purple-50 to-white border-purple-200">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Users className="size-5 text-purple-600" />
                  <h3>커뮤니티 통계</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">이 레시피를 만든 사람</span>
                    <span className="font-medium">{community.totalUsers}명</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">평균 유사도</span>
                    <span className="font-medium">{community.averageSimilarity}%</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full" onClick={onShowReviews}>
                  <TrendingUp className="size-4 mr-2" />
                  다른 사람들의 레시피 보기
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Shopping List */}
        <Card className="p-5 bg-white shadow-lg mt-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3>쇼핑 리스트</h3>
              <Badge variant="secondary">예상 {shoppingTotal}원</Badge>
            </div>

            {shoppingList.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                필요한 재료가 이미 모두 준비되어 있어요.
              </p>
            ) : (
              <div className="space-y-3">
                {shoppingList.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-sm text-muted-foreground">{item.amount}</span>
                    </div>
                    <div className="space-y-1">
                      {item.stores.map((store, j) => (
                        <div
                          key={j}
                          className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm"
                        >
                          <div>
                            <span className="font-medium">{store.name}</span>
                            <span className="text-muted-foreground ml-2">{store.product}</span>
                          </div>
                          <span className="font-medium">{store.price}원</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
              <ShoppingCart className="size-4 mr-2" />
              장바구니에 담기
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
