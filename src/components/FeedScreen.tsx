import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar } from './ui/avatar';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FeedPost {
  id: string;
  username: string;
  userAvatar: string;
  recipeName: string;
  originalRecipe: string;
  substitutions: string[];
  image: string;
  likes: number;
  comments: number;
  timeAgo: string;
  similarity: number;
}

interface FeedScreenProps {
  onPostClick: (post: FeedPost) => void;
}

export function FeedScreen({ onPostClick }: FeedScreenProps) {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set());

  const mockPosts: FeedPost[] = [
    {
      id: '1',
      username: '요리초보',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
      recipeName: '까르보나라',
      originalRecipe: '정통 까르보나라',
      substitutions: ['관찰레→베이컨', '페코리노→파마산'],
      image: 'https://images.unsplash.com/photo-1666600981961-6d4eebf6e4f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBmb29kJTIwcGFzdGF8ZW58MXx8fHwxNzYwMDE4MDIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 234,
      comments: 18,
      timeAgo: '2시간 전',
      similarity: 81,
    },
    {
      id: '2',
      username: '집밥러버',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
      recipeName: '김치찌개',
      originalRecipe: '정통 김치찌개',
      substitutions: ['돼지고기→참치캔', '된장→고추장'],
      image: 'https://images.unsplash.com/photo-1665088127661-83aeff6104c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwaW5ncmVkaWVudHMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc2MDAxODAzNnww&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 156,
      comments: 12,
      timeAgo: '5시간 전',
      similarity: 75,
    },
    {
      id: '3',
      username: '칵테일마스터',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
      recipeName: '마가리타',
      originalRecipe: '클래식 마가리타',
      substitutions: ['트리플섹→마멀레이드', '라임→레몬'],
      image: 'https://images.unsplash.com/photo-1684568519320-8c6b14f7e65f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHBsYXRpbmd8ZW58MXx8fHwxNzU5OTU5OTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 89,
      comments: 7,
      timeAgo: '1일 전',
      similarity: 74,
    },
    {
      id: '4',
      username: '주말셰프',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
      recipeName: '토마토 파스타',
      originalRecipe: '이탈리아 아라비아따',
      substitutions: ['페페론치노→청양고추', '바질→깻잎'],
      image: 'https://images.unsplash.com/photo-1606101206148-5ddfe4502be9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lbWFkZSUyMG1lYWwlMjBraXRjaGVufGVufDF8fHx8MTc2MDAxODAzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 312,
      comments: 24,
      timeAgo: '2일 전',
      similarity: 68,
    },
    {
      id: '5',
      username: '디저트러버',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5',
      recipeName: '티라미수',
      originalRecipe: '정통 티라미수',
      substitutions: ['마스카포네→크림치즈', '커피→믹스커피'],
      image: 'https://images.unsplash.com/photo-1586798254944-70501f40e564?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMHN3ZWV0fGVufDF8fHx8MTc1OTkyODg2NXww&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 428,
      comments: 31,
      timeAgo: '3일 전',
      similarity: 72,
    },
    {
      id: '6',
      username: '라면킹',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=6',
      recipeName: '짜파게티',
      originalRecipe: '짜장 라면',
      substitutions: ['춘장→된장', '양파→대파'],
      image: 'https://images.unsplash.com/photo-1597394412740-fc6d57326e73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG5vb2RsZXMlMjBib3dsfGVufDF8fHx8MTc2MDAwNzM0OHww&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 189,
      comments: 15,
      timeAgo: '4일 전',
      similarity: 85,
    },
  ];

  const handleLike = (postId: string) => {
    setLikedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const handleSave = (postId: string) => {
    setSavedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-orange-50 via-white to-amber-50 pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-xl">피드</h1>
          <p className="text-sm text-muted-foreground">다른 사람들의 레시피 대체 아이디어</p>
        </div>
      </div>

      {/* Feed Grid - Masonry Style */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="space-y-4">
          {mockPosts.map((post) => {
            const isLiked = likedPosts.has(post.id);
            const isSaved = savedPosts.has(post.id);

            return (
              <Card key={post.id} className="overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow">
                {/* User Info */}
                <div className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10">
                      <ImageWithFallback
                        src={post.userAvatar}
                        alt={post.username}
                        className="object-cover"
                      />
                    </Avatar>
                    <div>
                      <p className="font-medium">{post.username}</p>
                      <p className="text-xs text-muted-foreground">{post.timeAgo}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="size-5" />
                  </Button>
                </div>

                {/* Image */}
                <div
                  className="relative cursor-pointer"
                  onClick={() => onPostClick(post)}
                >
                  <ImageWithFallback
                    src={post.image}
                    alt={post.recipeName}
                    className="w-full aspect-square object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-sm">유사도 {post.similarity}%</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleLike(post.id)}
                        className="hover:bg-transparent"
                      >
                        <Heart
                          className={`size-6 ${
                            isLiked ? 'fill-red-500 text-red-500' : ''
                          }`}
                        />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => onPostClick(post)}>
                        <MessageCircle className="size-6" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Share2 className="size-6" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleSave(post.id)}
                      className="hover:bg-transparent"
                    >
                      <Bookmark
                        className={`size-6 ${
                          isSaved ? 'fill-foreground' : ''
                        }`}
                      />
                    </Button>
                  </div>

                  {/* Likes */}
                  <p className="font-medium">
                    좋아요 {isLiked ? post.likes + 1 : post.likes}개
                  </p>

                  {/* Content */}
                  <div>
                    <p>
                      <span className="font-medium">{post.username}</span>{' '}
                      {post.originalRecipe}로 {post.recipeName} 만들었어요!
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {post.substitutions.map((sub, i) => (
                        <span
                          key={i}
                          className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Comments */}
                  <button
                    onClick={() => onPostClick(post)}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    댓글 {post.comments}개 모두 보기
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
