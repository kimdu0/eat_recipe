import { useState } from 'react';
import { Search, PlayCircle, BookOpen, ChefHat } from 'lucide-react';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

interface CookingTerm {
  id: string;
  term: string;
  description: string;
  category: string;
  videoUrl: string;
  thumbnail: string;
}

const cookingTerms: CookingTerm[] = [
  {
    id: '1',
    term: '어슷썰기',
    description: '재료를 비스듬히 얇게 써는 방법. 채소의 단면이 넓어져 양념이 잘 배고 빨리 익습니다.',
    category: '썰기',
    videoUrl: 'https://www.youtube.com/watch?v=example1',
    thumbnail: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400',
  },
  {
    id: '2',
    term: '채썰기',
    description: '가늘고 길게 채를 치듯 써는 방법. 주로 파, 양파, 당근 등에 사용됩니다.',
    category: '썰기',
    videoUrl: 'https://www.youtube.com/watch?v=example2',
    thumbnail: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
  },
  {
    id: '3',
    term: '다지기',
    description: '재료를 잘게 썰어 으깨듯이 다지는 방법. 마늘, 생강, 양파 등에 주로 사용합니다.',
    category: '썰기',
    videoUrl: 'https://www.youtube.com/watch?v=example3',
    thumbnail: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400',
  },
  {
    id: '4',
    term: '볶기',
    description: '적은 양의 기름을 두르고 센 불에서 재빠르게 익히는 조리법입니다.',
    category: '조리법',
    videoUrl: 'https://www.youtube.com/watch?v=example4',
    thumbnail: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
  },
  {
    id: '5',
    term: '데치기',
    description: '끓는 물에 재료를 잠깐 넣었다 빼는 조리법. 아린 맛을 제거하거나 색을 선명하게 합니다.',
    category: '조리법',
    videoUrl: 'https://www.youtube.com/watch?v=example5',
    thumbnail: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
  },
  {
    id: '6',
    term: '조리기',
    description: '간장, 설탕 등의 양념을 넣고 약한 불에서 천천히 조려 간이 배게 하는 방법입니다.',
    category: '조리법',
    videoUrl: 'https://www.youtube.com/watch?v=example6',
    thumbnail: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
  },
  {
    id: '7',
    term: '숙회',
    description: '육류나 해산물을 살짝 데쳐서 차갑게 먹는 요리법입니다.',
    category: '조리법',
    videoUrl: 'https://www.youtube.com/watch?v=example7',
    thumbnail: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400',
  },
  {
    id: '8',
    term: '밑간',
    description: '본격적인 조리 전에 미리 간을 하는 것. 고기의 잡내를 제거하고 맛을 더합니다.',
    category: '손질',
    videoUrl: 'https://www.youtube.com/watch?v=example8',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
  },
];

const categories = ['전체', '썰기', '조리법', '손질'];

export function CookingGlossaryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const filteredTerms = cookingTerms.filter((term) => {
    const matchesSearch =
      term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === '전체' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
            <BookOpen className="size-6" />
          </div>
          <div>
            <h1 className="text-2xl">요리 용어집</h1>
            <p className="text-white/90 text-sm">Cooking Glossary</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
          <Input
            type="text"
            placeholder="용어 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/95 backdrop-blur-sm border-0"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 py-4 flex gap-2 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            className={`cursor-pointer whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0'
                : 'bg-white hover:bg-orange-50'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Terms Grid */}
      <div className="px-4 pb-4">
        {filteredTerms.length === 0 ? (
          <div className="text-center py-12">
            <ChefHat className="size-12 mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">검색 결과가 없습니다</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredTerms.map((term) => (
              <Card
                key={term.id}
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer bg-white"
                onClick={() => window.open(term.videoUrl, '_blank')}
              >
                <div className="flex gap-4 p-4">
                  {/* Thumbnail */}
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={term.thumbnail}
                      alt={term.term}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <PlayCircle className="size-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg">{term.term}</h3>
                      <Badge
                        variant="outline"
                        className="bg-gradient-to-r from-orange-100 to-amber-100 border-orange-300 text-orange-700 shrink-0"
                      >
                        {term.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {term.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Info Banner */}
      <div className="mx-4 mb-4 p-4 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg border border-orange-200">
        <div className="flex items-start gap-3">
          <ChefHat className="size-5 text-orange-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm text-orange-900">
              각 용어를 클릭하면 상세한 영상 가이드를 확인할 수 있습니다.
              레시피를 따라하다 모르는 용어가 나오면 언제든 확인하세요!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
