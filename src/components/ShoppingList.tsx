import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ShoppingCart, DollarSign, TrendingDown, Heart, Zap } from 'lucide-react';
import { Separator } from './ui/separator';

interface ShoppingItem {
  name: string;
  amount: string;
  alternatives: {
    tier: 'budget' | 'similar' | 'premium';
    product: string;
    price: number;
    store: string;
  }[];
}

interface ShoppingListProps {
  items: ShoppingItem[];
  storeName: string;
}

export function ShoppingList({ items, storeName }: ShoppingListProps) {
  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'budget':
        return <TrendingDown className="size-4" />;
      case 'similar':
        return <Zap className="size-4" />;
      case 'premium':
        return <Heart className="size-4" />;
    }
  };

  const getTierLabel = (tier: string) => {
    switch (tier) {
      case 'budget':
        return '가장 싸게';
      case 'similar':
        return '가장 비슷하게';
      case 'premium':
        return '가장 건강하게';
    }
  };

  const calculateTotal = (tier: 'budget' | 'similar' | 'premium') => {
    return items.reduce((sum, item) => {
      const alt = item.alternatives.find(a => a.tier === tier);
      return sum + (alt?.price || 0);
    }, 0);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingCart className="size-5" />
        <h3>쇼핑 리스트</h3>
        <Badge variant="outline" className="ml-auto">{storeName}</Badge>
      </div>

      <p className="text-muted-foreground mb-4">부족한 재료를 확인하고 구매하세요</p>

      <Tabs defaultValue="similar" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="budget" className="gap-1">
            <TrendingDown className="size-3" />
            저렴
          </TabsTrigger>
          <TabsTrigger value="similar" className="gap-1">
            <Zap className="size-3" />
            유사
          </TabsTrigger>
          <TabsTrigger value="premium" className="gap-1">
            <Heart className="size-3" />
            건강
          </TabsTrigger>
        </TabsList>

        {(['budget', 'similar', 'premium'] as const).map((tier) => (
          <TabsContent key={tier} value={tier} className="space-y-3">
            <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg">
              {getTierIcon(tier)}
              <span>{getTierLabel(tier)}</span>
            </div>

            <div className="space-y-2">
              {items.map((item, idx) => {
                const alternative = item.alternatives.find(a => a.tier === tier);
                return (
                  <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <p>{alternative?.product}</p>
                      <p className="text-sm text-muted-foreground">{item.amount} 필요</p>
                    </div>
                    <div className="text-right">
                      <p>₩{alternative?.price.toLocaleString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
              <div className="flex items-center gap-2">
                <DollarSign className="size-5" />
                <span>예상 총액</span>
              </div>
              <span className="text-xl">₩{calculateTotal(tier).toLocaleString()}</span>
            </div>

            <Button className="w-full">
              <ShoppingCart className="size-4 mr-2" />
              장바구니에 추가
            </Button>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}
