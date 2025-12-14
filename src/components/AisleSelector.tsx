import { Card } from './ui/card';
import { Button } from './ui/button';
import { Store, ShoppingCart } from 'lucide-react';

interface AisleSelectorProps {
  selectedStore: string | null;
  onStoreSelect: (store: string) => void;
}

const stores = [
  { id: 'gs25', name: 'GS25', type: '편의점' },
  { id: 'cu', name: 'CU', type: '편의점' },
  { id: 'seven', name: '세븐일레븐', type: '편의점' },
  { id: 'emart24', name: '이마트24', type: '편의점' },
  { id: 'emart', name: '이마트', type: '대형마트' },
  { id: 'homeplus', name: '홈플러스', type: '대형마트' },
  { id: 'lotte', name: '롯데마트', type: '대형마트' },
  { id: 'coupang', name: '쿠팡', type: '온라인' },
];

export function AisleSelector({ selectedStore, onStoreSelect }: AisleSelectorProps) {
  const storesByType = stores.reduce((acc, store) => {
    if (!acc[store.type]) acc[store.type] = [];
    acc[store.type].push(store);
    return acc;
  }, {} as Record<string, typeof stores>);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Store className="size-5" />
        <h3>매장 선택 (Aisle 모드)</h3>
      </div>
      
      <p className="text-muted-foreground mb-4">구매 가능한 매장을 선택하세요</p>

      <div className="space-y-4">
        {Object.entries(storesByType).map(([type, typeStores]) => (
          <div key={type}>
            <p className="mb-2">{type}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {typeStores.map((store) => (
                <Button
                  key={store.id}
                  variant={selectedStore === store.id ? "default" : "outline"}
                  onClick={() => onStoreSelect(store.id)}
                  className="h-auto py-3 flex flex-col gap-1"
                >
                  <ShoppingCart className="size-4" />
                  <span>{store.name}</span>
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedStore && (
        <div className="mt-4 p-3 bg-primary/5 rounded-lg">
          <p className="text-sm">
            선택된 매장: <span className="text-primary">{stores.find(s => s.id === selectedStore)?.name}</span>
          </p>
        </div>
      )}
    </Card>
  );
}
