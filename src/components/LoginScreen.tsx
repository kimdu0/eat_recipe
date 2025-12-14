import { useState } from 'react';
import { ChefHat, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface LoginScreenProps {
  onLogin: (payload: { email: string; password: string }) => Promise<void> | void;
  onSignup: (payload: { email: string; password: string; nickname: string }) => Promise<void> | void;
  onSocialLogin?: () => Promise<void> | void;
  isLoading?: boolean;
}

export function LoginScreen({
  onLogin,
  onSignup,
  onSocialLogin,
  isLoading = false,
}: LoginScreenProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('demo@eatneun.com');
  const [password, setPassword] = useState('demo1234');
  const [nickname, setNickname] = useState('요리왕김요리');

  const handleSubmit = async () => {
    if (mode === 'login') {
      await onLogin({ email, password });
    } else {
      await onSignup({ email, password, nickname });
    }
  };

  const disabled =
    !email.trim() || !password.trim() || (mode === 'signup' && !nickname.trim()) || isLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl shadow-lg shadow-orange-200/50">
            <ChefHat className="size-10 text-white" />
          </div>
          <div>
            <h1 className="text-4xl mb-2">Eat는걸로</h1>
            <p className="text-muted-foreground">
              집 재료로 만드는<br />똑똑한 레시피 대체
            </p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="p-8 shadow-xl border-0 bg-white/80 backdrop-blur">
          <div className="grid grid-cols-2 gap-2 mb-6">
            <Button
              variant={mode === 'login' ? 'default' : 'outline'}
              onClick={() => setMode('login')}
              className="w-full"
            >
              로그인
            </Button>
            <Button
              variant={mode === 'signup' ? 'default' : 'outline'}
              onClick={() => setMode('signup')}
              className="w-full"
            >
              회원가입
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {mode === 'signup' && (
              <div className="space-y-2">
                <Label htmlFor="nickname">닉네임</Label>
                <Input
                  id="nickname"
                  placeholder="요리왕김요리"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                type="password"
                placeholder="8자 이상 입력"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={disabled}
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg"
            >
              <Sparkles className="size-4 mr-2" />
              {mode === 'login' ? '로그인' : '회원가입'}
            </Button>

            <div className="pt-3 space-y-2">
              <p className="text-xs text-center text-muted-foreground">간편 로그인(데모 계정)</p>
              <div className="space-y-2">
                <Button
                  onClick={() => onSocialLogin?.()}
                  className="w-full h-12 bg-[#FEE500] hover:bg-[#FEE500]/90 text-[#000000] shadow-md"
                  disabled={isLoading}
                >
                  카카오로 시작하기
                </Button>
                <Button
                  onClick={() => onSocialLogin?.()}
                  className="w-full h-12 bg-[#03C75A] hover:bg-[#03C75A]/90 text-white shadow-md"
                  disabled={isLoading}
                >
                  네이버로 시작하기
                </Button>
                <Button
                  onClick={() => onSocialLogin?.()}
                  variant="outline"
                  className="w-full h-12 bg-white hover:bg-gray-50 border-2 shadow-md"
                  disabled={isLoading}
                >
                  Google로 시작하기
                </Button>
              </div>
              <p className="text-xs text-center text-muted-foreground">
                데모 계정으로 바로 체험해보세요
              </p>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-muted-foreground">
            <p>
              가입 시 <span className="underline">서비스 이용약관</span> 및<br />
              <span className="underline">개인정보 처리방침</span>에 동의하게 됩니다
            </p>
          </div>
        </Card>

        {/* Version */}
        <div className="text-center text-sm text-muted-foreground">v0.1</div>
      </div>
    </div>
  );
}
