import { useState } from 'react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ChefHat, Link as LinkIcon, FileText, Sparkles, Loader2 } from 'lucide-react';
import { type AnalysisSummary } from '../services/api';

interface MainHomeProps {
  onRecipeSubmit: (input: string, type: 'url' | 'text') => Promise<void>;
  isAnalyzing: boolean;
  recentRecipes: AnalysisSummary[];
}

function formatRelativeTime(value?: string) {
  if (!value) return '';
  const diff = Date.now() - new Date(value).getTime();
  const minutes = Math.floor(diff / 1000 / 60);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}

export function MainHome({ onRecipeSubmit, isAnalyzing, recentRecipes }: MainHomeProps) {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'url' | 'text'>('url');

  const handleSubmit = async () => {
    if (input.trim()) {
      await onRecipeSubmit(input, mode);
      setInput('');
    }
  };

  const fallbackRecent = ['까르보나라', '마가리타 칵테일', '김치찌개'];
  const recentList = recentRecipes.length
    ? recentRecipes
    : fallbackRecent.map((title, idx) => ({
        id: `${idx}`,
        title,
        createdAt: new Date(Date.now() - idx * 60 * 60 * 1000).toISOString(),
      }));

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-orange-50 via-white to-amber-50 pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl">
            <ChefHat className="size-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl">Eat는걸로</h1>
            <p className="text-xs text-muted-foreground">오늘 뭐 해먹지?</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-8 space-y-6">
        {/* Welcome Section */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full">
            <Sparkles className="size-4 text-orange-500" />
            <span className="text-sm text-orange-700">집 재료로 똑똑하게</span>
          </div>
          <h2 className="text-2xl">
            레시피를 입력해주세요
          </h2>
          <p className="text-muted-foreground">
            유튜브, 블로그 링크 또는 레시피 텍스트
          </p>
        </div>

        {/* Input Card */}
        <Card className="p-6 border-2 border-dashed border-orange-200 bg-white shadow-lg">
          <div className="space-y-4">
            {/* Mode Toggle */}
            <div className="flex gap-2">
              <Button
                variant={mode === 'url' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMode('url')}
                className="flex-1"
              >
                <LinkIcon className="size-4 mr-2" />
                링크
              </Button>
              <Button
                variant={mode === 'text' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMode('text')}
                className="flex-1"
              >
                <FileText className="size-4 mr-2" />
                텍스트
              </Button>
            </div>

            {/* Input Field */}
            {mode === 'url' ? (
              <Input
                placeholder="https://youtube.com/... 또는 블로그 링크"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="h-12"
              />
            ) : (
              <Textarea
                placeholder="레시피를 붙여넣으세요&#10;&#10;재료: 파스타 200g, 베이컨...&#10;조리법: 1. 물을 끓인다..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={8}
                className="resize-none"
              />
            )}

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={!input.trim() || isAnalyzing}
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-200/50"
            >
              {isAnalyzing ? (
                <Loader2 className="size-4 mr-2 animate-spin" />
              ) : (
                <Sparkles className="size-4 mr-2" />
              )}
              {isAnalyzing ? '분석 중...' : '레시피 분석하기'}
            </Button>
          </div>
        </Card>

        {/* Quick Tips */}
        <div className="space-y-3">
          <h3 className="text-sm text-muted-foreground">💡 이렇게 사용해보세요</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 bg-orange-50/50 border-orange-100">
              <div className="space-y-1">
                <p className="text-sm">📱 유튜브 링크</p>
                <p className="text-xs text-muted-foreground">영상 레시피 자동 추출</p>
              </div>
            </Card>
            <Card className="p-4 bg-amber-50/50 border-amber-100">
              <div className="space-y-1">
                <p className="text-sm">📝 블로그 글</p>
                <p className="text-xs text-muted-foreground">재료·조리법 분석</p>
              </div>
            </Card>
            <Card className="p-4 bg-orange-50/50 border-orange-100">
              <div className="space-y-1">
                <p className="text-sm">✂️ 복사 붙여넣기</p>
                <p className="text-xs text-muted-foreground">텍스트로도 OK</p>
              </div>
            </Card>
            <Card className="p-4 bg-amber-50/50 border-amber-100">
              <div className="space-y-1">
                <p className="text-sm">🔄 자동 대체</p>
                <p className="text-xs text-muted-foreground">집 재료로 변환</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Recent Recipes */}
        <div className="space-y-3">
          <h3 className="text-sm text-muted-foreground">🕐 최근 분석한 레시피</h3>
          <div className="space-y-2">
            {recentList.map((recipe) => (
              <Card
                key={recipe.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                onClick={() => onRecipeSubmit(recipe.title, 'text')}
              >
                <div className="flex items-center justify-between">
                  <span>{recipe.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatRelativeTime(recipe.createdAt)}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
