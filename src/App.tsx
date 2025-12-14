import { useEffect, useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { BottomNav } from './components/BottomNav';
import { MainHome } from './components/MainHome';
import { FeedScreen } from './components/FeedScreen';
import { MyIngredientsScreen } from './components/MyIngredientsScreen';
import { RecipeResultScreen } from './components/RecipeResultScreen';
import { RecipeReviewModal } from './components/RecipeReviewModal';
import { CookingGlossaryScreen } from './components/CookingGlossaryScreen';
import { MyPageScreen } from './components/MyPageScreen';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import {
  addIngredient,
  analyzeRecipe,
  getRecentAnalyses,
  getIngredients as fetchIngredients,
  login,
  logout,
  removeIngredient,
  restoreSession,
  signUp,
  updateProfile,
  type AnalysisSummary,
  type RecipeAnalysis,
  type UserProfile,
} from './services/api';

type Screen = 'home' | 'feed' | 'ingredients' | 'result' | 'glossary' | 'mypage';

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

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipeResult, setRecipeResult] = useState<RecipeAnalysis | null>(null);
  const [recentAnalyses, setRecentAnalyses] = useState<AnalysisSummary[]>([]);
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    (async () => {
      const session = await restoreSession();
      if (session?.user) {
        setUser(session.user);
        setIngredients(session.user.ingredients || []);
        await refreshRecentAnalyses();
      }
      setAppReady(true);
    })();
  }, []);

  const refreshRecentAnalyses = async () => {
    try {
      const recent = await getRecentAnalyses(5);
      setRecentAnalyses(recent);
    } catch (error) {
      console.error(error);
    }
  };

  const refreshIngredients = async () => {
    try {
      const list = await fetchIngredients();
      setIngredients(list);
      setUser((prev) => (prev ? { ...prev, ingredients: list } : prev));
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogin = async (payload: { email: string; password: string }) => {
    setIsAuthLoading(true);
    try {
      const { user } = await login(payload);
      setUser(user);
      setIngredients(user.ingredients || []);
      await refreshRecentAnalyses();
      toast.success('Eat는걸로에 오신 것을 환영합니다! 🎉');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '로그인에 실패했습니다');
    } finally {
      setIsAuthLoading(false);
      setCurrentScreen('home');
    }
  };

  const handleSignup = async (payload: {
    email: string;
    password: string;
    nickname: string;
  }) => {
    setIsAuthLoading(true);
    try {
      const { user } = await signUp(payload);
      setUser(user);
      setIngredients(user.ingredients || []);
      toast.success('회원가입이 완료되었습니다!');
      await refreshRecentAnalyses();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '회원가입에 실패했습니다');
    } finally {
      setIsAuthLoading(false);
      setCurrentScreen('home');
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setIngredients([]);
    setRecipeResult(null);
    setCurrentScreen('home');
    toast('로그아웃되었습니다');
  };

  const handleRecipeSubmit = async (input: string, type: 'url' | 'text') => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    toast('레시피를 분석 중입니다...', {
      description: type === 'url' ? '링크에서 재료를 추출하는 중' : '텍스트를 정리하는 중',
    });
    try {
      const analysis = await analyzeRecipe({
        input,
        type,
        pantry: ingredients,
        selectedStores: user?.selectedStores || [],
      });
      setRecipeResult(analysis);
      setUser((prev) =>
        prev ? { ...prev, recipesCreated: prev.recipesCreated + 1 } : prev
      );
      setCurrentScreen('result');
      toast.success('분석 완료! 오늘의 레시피를 확인하세요');
      await refreshRecentAnalyses();
      await refreshIngredients();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '분석에 실패했습니다');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTabChange = (tab: string) => {
    setCurrentScreen(tab as Screen);
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handlePostClick = (post: FeedPost) => {
    setShowReviewModal(true);
  };

  const handleAddIngredient = async (ingredient: string) => {
    if (!ingredient.trim()) return;
    try {
      const list = await addIngredient(ingredient);
      setIngredients(list);
      setUser((prev) => (prev ? { ...prev, ingredients: list } : prev));
      toast.success('재료가 추가되었습니다');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '재료를 저장하지 못했어요');
    }
  };

  const handleRemoveIngredient = async (ingredient: string) => {
    try {
      const list = await removeIngredient(ingredient);
      setIngredients(list);
      setUser((prev) => (prev ? { ...prev, ingredients: list } : prev));
      toast.success('재료를 삭제했습니다');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '재료를 삭제하지 못했어요');
    }
  };

  const handleProfileUpdate = async (
    updates: Partial<Omit<UserProfile, 'id' | 'joinDate' | 'recipesCreated' | 'recipesLiked'>>
  ) => {
    try {
      const updated = await updateProfile(updates);
      setUser(updated);
      toast.success('정보를 저장했어요');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '저장에 실패했습니다');
    }
  };

  const handleDemoLogin = async () => {
    await handleLogin({ email: 'demo@eatneun.com', password: 'demo1234' });
  };

  if (!user && !appReady) {
    return null;
  }

  // Not logged in - show login screen
  if (!user) {
    return (
      <LoginScreen
        onLogin={handleLogin}
        onSignup={handleSignup}
        onSocialLogin={handleDemoLogin}
        isLoading={isAuthLoading}
      />
    );
  }

  // Logged in - show main app
  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Main Content */}
      <main className="relative">
        {currentScreen === 'home' && (
          <MainHome
            onRecipeSubmit={handleRecipeSubmit}
            isAnalyzing={isAnalyzing}
            recentRecipes={recentAnalyses}
          />
        )}
        {currentScreen === 'feed' && (
          <FeedScreen onPostClick={handlePostClick} />
        )}
        {currentScreen === 'ingredients' && (
          <MyIngredientsScreen
            ingredients={ingredients}
            onAddIngredient={handleAddIngredient}
            onRemoveIngredient={handleRemoveIngredient}
          />
        )}
        {currentScreen === 'glossary' && <CookingGlossaryScreen />}
        {currentScreen === 'mypage' && (
          <MyPageScreen
            profile={user}
            onUpdateProfile={handleProfileUpdate}
            onLogout={handleLogout}
          />
        )}
        {currentScreen === 'result' && (
          <RecipeResultScreen
            result={recipeResult}
            onBack={handleBackToHome}
            onShowReviews={() => setShowReviewModal(true)}
          />
        )}
      </main>

      {/* Bottom Navigation - hide on result screen */}
      {currentScreen !== 'result' && (
        <BottomNav
          activeTab={currentScreen}
          onTabChange={handleTabChange}
        />
      )}

      {/* Review Modal */}
      <RecipeReviewModal
        open={showReviewModal}
        onClose={() => setShowReviewModal(false)}
      />
    </div>
  );
}
