import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { Link, FileText } from 'lucide-react';

interface RecipeInputProps {
  onRecipeSubmit: (url: string, type: 'url' | 'text') => void;
}

export function RecipeInput({ onRecipeSubmit }: RecipeInputProps) {
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [activeTab, setActiveTab] = useState<'url' | 'text'>('url');

  const handleSubmit = () => {
    if (activeTab === 'url' && url.trim()) {
      onRecipeSubmit(url, 'url');
    } else if (activeTab === 'text' && text.trim()) {
      onRecipeSubmit(text, 'text');
    }
  };

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h2>레시피 입력</h2>
        <p className="text-muted-foreground mt-1">유튜브나 블로그 링크, 또는 레시피 텍스트를 입력하세요</p>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'url' | 'text')}>
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="url" className="gap-2">
            <Link className="size-4" />
            URL
          </TabsTrigger>
          <TabsTrigger value="text" className="gap-2">
            <FileText className="size-4" />
            텍스트
          </TabsTrigger>
        </TabsList>

        <TabsContent value="url" className="space-y-4">
          <Input
            placeholder="https://youtube.com/... 또는 블로그 링크"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
          <div className="flex gap-2 text-muted-foreground">
            <div className="px-2 py-1 bg-muted rounded">예: 유튜브</div>
            <div className="px-2 py-1 bg-muted rounded">블로그</div>
          </div>
        </TabsContent>

        <TabsContent value="text" className="space-y-4">
          <Textarea
            placeholder="레시피 재료와 조리법을 입력하세요...&#10;&#10;예:&#10;재료: 스파게티 200g, 베이컨 100g, 계란 2개...&#10;조리법: 1. 물을 끓인다..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            className="resize-none"
          />
        </TabsContent>
      </Tabs>

      <Button 
        onClick={handleSubmit} 
        className="w-full mt-4"
        disabled={activeTab === 'url' ? !url.trim() : !text.trim()}
      >
        레시피 분석하기
      </Button>
    </Card>
  );
}
