import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Avatar } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Heart, MessageCircle, ThumbsUp, Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Review {
  id: string;
  username: string;
  userAvatar: string;
  rating: number;
  timeAgo: string;
  content: string;
  substitutions: { original: string; substitute: string }[];
  likes: number;
  replies: number;
  images?: string[];
}

interface RecipeReviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function RecipeReviewModal({ open, onClose }: RecipeReviewModalProps) {
  const [newComment, setNewComment] = useState('');
  const [selectedTab, setSelectedTab] = useState('reviews');

  const reviews: Review[] = [
    {
      id: '1',
      username: '요리초보',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
      rating: 95,
      timeAgo: '2시간 전',
      content: '베이컨 대신 관찰레 쓰니까 진짜 맛있어요! 소금 줄이라는 팁 대로 했더니 완벽했습니다 👍',
      substitutions: [
        { original: '관찰레', substitute: '베이컨' },
        { original: '페코리노', substitute: '파마산' },
      ],
      likes: 24,
      replies: 3,
      images: ['https://images.unsplash.com/photo-1666600981961-6d4eebf6e4f7?w=400'],
    },
    {
      id: '2',
      username: '파스타킹',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
      rating: 88,
      timeAgo: '5시간 전',
      content: '파마산 치즈 10% 더 넣으라는 거 꿀팁이네요! 페코리노 없어도 충분히 맛있어요',
      substitutions: [{ original: '페코리노', substitute: '파마산' }],
      likes: 18,
      replies: 1,
    },
    {
      id: '3',
      username: '집밥러버',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
      rating: 82,
      timeAgo: '1일 전',
      content: '면수 넣는 양 조절이 좀 어려웠지만 결과는 좋았어요. 다음엔 60ml부터 시작해볼게요',
      substitutions: [
        { original: '관찰레', substitute: '베이컨' },
        { original: '페코리노', substitute: '파마산' },
      ],
      likes: 12,
      replies: 5,
    },
    {
      id: '4',
      username: '주말셰프',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
      rating: 91,
      timeAgo: '2일 전',
      content: '베이컨 기름 렌더링 시간 늘리라는 거 정말 중요해요! 풍미가 확 살아났어요',
      substitutions: [{ original: '관찰레', substitute: '베이컨' }],
      likes: 31,
      replies: 7,
      images: [
        'https://images.unsplash.com/photo-1606101206148-5ddfe4502be9?w=400',
        'https://images.unsplash.com/photo-1665088127661-83aeff6104c4?w=400',
      ],
    },
  ];

  const tips = [
    {
      id: '1',
      username: '요리고수',
      content: '달걀 스크램블 방지 꿀팁: 불 끄고 1분 기다렸다가 넣으세요!',
      likes: 89,
    },
    {
      id: '2',
      username: '파스타마스터',
      content: '면수는 3번에 나눠서 조금씩 넣는게 실패 안해요',
      likes: 67,
    },
    {
      id: '3',
      username: '집밥요정',
      content: '치즈 넣기 전에 파스타 식히는게 포인트입니다',
      likes: 54,
    },
  ];

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      console.log('New comment:', newComment);
      setNewComment('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[85vh] p-0 gap-0">
        <DialogHeader className="px-4 py-3 border-b">
          <DialogTitle>커뮤니티 리뷰</DialogTitle>
        </DialogHeader>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="flex-1 flex flex-col">
          <TabsList className="w-full rounded-none border-b">
            <TabsTrigger value="reviews" className="flex-1">
              리뷰 ({reviews.length})
            </TabsTrigger>
            <TabsTrigger value="tips" className="flex-1">
              팁 ({tips.length})
            </TabsTrigger>
          </TabsList>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="flex-1 m-0">
            <ScrollArea className="h-[calc(85vh-180px)]">
              <div className="p-4 space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="space-y-3 pb-4 border-b last:border-0">
                    {/* User Info */}
                    <div className="flex items-start gap-3">
                      <Avatar className="size-10">
                        <ImageWithFallback
                          src={review.userAvatar}
                          alt={review.username}
                          className="object-cover"
                        />
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{review.username}</p>
                            <p className="text-xs text-muted-foreground">{review.timeAgo}</p>
                          </div>
                          <Badge variant="secondary">유사도 {review.rating}%</Badge>
                        </div>
                      </div>
                    </div>

                    {/* Substitutions */}
                    <div className="flex flex-wrap gap-2">
                      {review.substitutions.map((sub, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {sub.original}→{sub.substitute}
                        </Badge>
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-sm">{review.content}</p>

                    {/* Images */}
                    {review.images && (
                      <div className="flex gap-2">
                        {review.images.map((img, i) => (
                          <div key={i} className="w-20 h-20 rounded-lg overflow-hidden">
                            <ImageWithFallback
                              src={img}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <button className="flex items-center gap-1 hover:text-foreground">
                        <Heart className="size-4" />
                        {review.likes}
                      </button>
                      <button className="flex items-center gap-1 hover:text-foreground">
                        <MessageCircle className="size-4" />
                        {review.replies}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips" className="flex-1 m-0">
            <ScrollArea className="h-[calc(85vh-180px)]">
              <div className="p-4 space-y-3">
                {tips.map((tip) => (
                  <div
                    key={tip.id}
                    className="p-4 bg-amber-50/50 border border-amber-100 rounded-lg space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">{tip.username}</p>
                      <Badge variant="secondary" className="text-xs">
                        💡 팁
                      </Badge>
                    </div>
                    <p className="text-sm">{tip.content}</p>
                    <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                      <ThumbsUp className="size-4" />
                      {tip.likes}
                    </button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>

        {/* Comment Input */}
        <div className="p-4 border-t bg-background">
          <div className="flex gap-2">
            <Textarea
              placeholder="댓글을 입력하세요..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={2}
              className="resize-none"
            />
            <Button
              size="icon"
              onClick={handleSubmitComment}
              disabled={!newComment.trim()}
              className="flex-shrink-0"
            >
              <Send className="size-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
