import { useEffect, useState } from 'react';
import {
  Crown,
  Settings,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  Edit2,
  Mail,
  Calendar,
  Award,
  Store,
  Truck,
} from 'lucide-react';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { type UserProfile } from '../services/api';

interface StoreOption {
  id: string;
  name: string;
  type: 'convenience' | 'supermarket';
  color: string;
}

interface DeliveryService {
  id: string;
  name: string;
  description: string;
  color: string;
  minOrder: string;
  deliveryTime: string;
}

interface MyPageScreenProps {
  profile: UserProfile;
  onUpdateProfile: (
    updates: Partial<Omit<UserProfile, 'id' | 'joinDate' | 'recipesCreated' | 'recipesLiked'>>
  ) => Promise<void> | void;
  onLogout: () => void;
}

export function MyPageScreen({ profile, onUpdateProfile, onLogout }: MyPageScreenProps) {
  const [notifications, setNotifications] = useState(profile.notifications);

  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editNickname, setEditNickname] = useState(profile.nickname);
  const [showStoresSheet, setShowStoresSheet] = useState(false);
  const [showDeliverySheet, setShowDeliverySheet] = useState(false);

  // Stores data
  const stores: StoreOption[] = [
    { id: 'cu', name: 'CU', type: 'convenience', color: '#7B3F9E' },
    { id: 'gs25', name: 'GS25', type: 'convenience', color: '#0078BF' },
    { id: 'seven', name: '세븐일레븐', type: 'convenience', color: '#007F3E' },
    { id: 'emart24', name: '이마트24', type: 'convenience', color: '#FFBB00' },
    { id: 'emart', name: '이마트', type: 'supermarket', color: '#FFBB00' },
    { id: 'homeplus', name: '홈플러스', type: 'supermarket', color: '#E31E24' },
    { id: 'lottemart', name: '롯데마트', type: 'supermarket', color: '#E31E24' },
  ];

  const [selectedStores, setSelectedStores] = useState<string[]>(profile.selectedStores);

  // Delivery services data
  const services: DeliveryService[] = [
    {
      id: 'coupang',
      name: '쿠팡',
      description: '로켓배송으로 빠르게',
      color: '#5F0080',
      minOrder: '무료배송',
      deliveryTime: '오늘/내일도착',
    },
    {
      id: 'kurly',
      name: '마켓컬리',
      description: '신선식품 전문',
      color: '#5F0081',
      minOrder: '12,000원',
      deliveryTime: '새벽배송',
    },
    {
      id: 'ssg',
      name: '쓱 (SSG닷컴)',
      description: '이마트몰 통합배송',
      color: '#EA1917',
      minOrder: '무료배송',
      deliveryTime: '당일배송',
    },
    {
      id: 'bmart',
      name: 'B마트 (배민)',
      description: '동네 슈퍼 빠른 배달',
      color: '#2AC1BC',
      minOrder: '12,000원',
      deliveryTime: '30분~1시간',
    },
  ];

  const [selectedServices, setSelectedServices] = useState<string[]>(profile.selectedServices);

  useEffect(() => {
    setNotifications(profile.notifications);
    setEditNickname(profile.nickname);
    setSelectedStores(profile.selectedStores);
    setSelectedServices(profile.selectedServices);
  }, [profile]);

  const handleSaveNickname = async () => {
    await onUpdateProfile({ nickname: editNickname });
    setShowEditDialog(false);
  };

  const handleToggleStore = async (storeId: string) => {
    const updated = selectedStores.includes(storeId)
      ? selectedStores.filter((id) => id !== storeId)
      : [...selectedStores, storeId];
    setSelectedStores(updated);
    await onUpdateProfile({ selectedStores: updated });
  };

  const handleToggleService = async (serviceId: string) => {
    const updated = selectedServices.includes(serviceId)
      ? selectedServices.filter((id) => id !== serviceId)
      : [...selectedServices, serviceId];
    setSelectedServices(updated);
    await onUpdateProfile({ selectedServices: updated });
  };

  const handleNotificationChange = async (changes: Partial<typeof notifications>) => {
    const updated = { ...notifications, ...changes };
    setNotifications(updated);
    await onUpdateProfile({ notifications: updated });
  };

  const convenienceStores = stores.filter((s) => s.type === 'convenience');
  const supermarkets = stores.filter((s) => s.type === 'supermarket');

  const menuItems = [
    {
      id: 'stores',
      label: '매장 관리',
      icon: Store,
      hasArrow: true,
      badge: selectedStores.length,
    },
    {
      id: 'delivery',
      label: '배달 서비스',
      icon: Truck,
      hasArrow: true,
      badge: selectedServices.length,
    },
    {
      id: 'notifications',
      label: '알림 설정',
      icon: Bell,
      hasToggle: true,
    },
    {
      id: 'settings',
      label: '앱 설정',
      icon: Settings,
      hasArrow: true,
    },
    {
      id: 'help',
      label: '도움말',
      icon: HelpCircle,
      hasArrow: true,
    },
    {
      id: 'logout',
      label: '로그아웃',
      icon: LogOut,
      hasArrow: true,
      danger: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header with Profile */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <Avatar className="size-20 border-4 border-white/30">
            <AvatarImage src={profile.avatar} alt={profile.nickname} />
            <AvatarFallback>{profile.nickname[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl">{profile.nickname}</h1>
              <button
                onClick={() => setShowEditDialog(true)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                <Edit2 className="size-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 text-white/90 text-sm">
              <Mail className="size-4" />
              <span>{profile.email}</span>
            </div>
            <div className="flex items-center gap-2 text-white/90 text-sm mt-1">
              <Calendar className="size-4" />
              <span>가입일: {profile.joinDate}</span>
            </div>
          </div>
        </div>

        {/* Premium Badge */}
        {profile.isPremium ? (
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-400 rounded-full">
                <Crown className="size-5 text-yellow-900" />
              </div>
              <div className="flex-1">
                <p className="flex items-center gap-2">
                  <span>프리미엄 회원</span>
                  <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400">
                    PREMIUM
                  </Badge>
                </p>
                <p className="text-sm text-white/80">
                  모든 기능을 무제한으로 이용하고 있어요!
                </p>
              </div>
            </div>
          </div>
        ) : (
          <Button className="w-full bg-yellow-400 text-yellow-900 hover:bg-yellow-500">
            <Crown className="size-5 mr-2" />
            프리미엄 가입하기
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="px-4 -mt-4 mb-6">
        <Card className="p-4 bg-white shadow-lg">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Award className="size-4 text-orange-500" />
                <p className="text-2xl bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  {profile.recipesCreated}
                </p>
              </div>
              <p className="text-sm text-gray-600">만든 레시피</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-2xl">❤️</span>
                <p className="text-2xl bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  {profile.recipesLiked}
                </p>
              </div>
              <p className="text-sm text-gray-600">좋아요한 레시피</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="px-4 space-y-2">
        <h2 className="text-sm text-gray-500 mb-3 px-2">설정</h2>

        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isNotification = item.id === 'notifications';

          return (
            <div key={item.id}>
              {index > 0 && item.danger && <Separator className="my-2" />}
              <Card
              className={`p-4 bg-white hover:shadow-md transition-all cursor-pointer ${
                item.danger ? 'hover:bg-red-50' : ''
              }`}
              onClick={() => {
                if (item.id === 'stores') {
                  setShowStoresSheet(true);
                } else if (item.id === 'delivery') {
                  setShowDeliverySheet(true);
                } else if (item.id === 'logout') {
                  onLogout();
                } else if (!isNotification) {
                  // Handle other menu item clicks
                  console.log(`Clicked: ${item.id}`);
                }
              }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-full ${
                        item.danger
                          ? 'bg-red-100'
                          : 'bg-gradient-to-r from-orange-100 to-amber-100'
                      }`}
                    >
                      <Icon
                        className={`size-5 ${
                          item.danger ? 'text-red-600' : 'text-orange-600'
                        }`}
                      />
                    </div>
                    <span
                      className={item.danger ? 'text-red-600' : 'text-gray-900'}
                    >
                      {item.label}
                    </span>
                  </div>

                  {item.hasToggle && (
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => handleNotificationChange({ push: checked })}
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}

                  {item.badge !== undefined && (
                    <Badge variant="secondary" className="mr-2">
                      {item.badge}
                    </Badge>
                  )}

                  {item.hasArrow && (
                    <ChevronRight
                      className={`size-5 ${
                        item.danger ? 'text-red-400' : 'text-gray-400'
                      }`}
                    />
                  )}
                </div>

                {/* Notification sub-items */}
                {isNotification && notifications.push && (
                  <div className="ml-11 mt-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">이메일 알림</span>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) =>
                          handleNotificationChange({ email: checked })
                        }
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">업데이트 알림</span>
                      <Switch
                        checked={notifications.updates}
                        onCheckedChange={(checked) =>
                          handleNotificationChange({
                            updates: checked,
                          })
                        }
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </div>
                )}
              </Card>
            </div>
          );
        })}
      </div>

      {/* Store Sheet */}
      <Sheet open={showStoresSheet} onOpenChange={setShowStoresSheet}>
        <SheetContent side="bottom" className="max-h-[80vh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>매장 관리</SheetTitle>
          </SheetHeader>
          <div className="py-4 space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">편의점</h4>
              <div className="grid grid-cols-2 gap-2">
                {convenienceStores.map((store) => (
                  <label
                    key={store.id}
                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer"
                  >
                    <Checkbox
                      checked={selectedStores.includes(store.id)}
                      onCheckedChange={() => handleToggleStore(store.id)}
                    />
                    <div>
                      <p className="font-medium" style={{ color: store.color }}>
                        {store.name}
                      </p>
                      <p className="text-xs text-muted-foreground">가까운 매장에서 추천</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium mb-2">대형마트</h4>
              <div className="grid grid-cols-2 gap-2">
                {supermarkets.map((store) => (
                  <label
                    key={store.id}
                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer"
                  >
                    <Checkbox
                      checked={selectedStores.includes(store.id)}
                      onCheckedChange={() => handleToggleStore(store.id)}
                    />
                    <div>
                      <p className="font-medium" style={{ color: store.color }}>
                        {store.name}
                      </p>
                      <p className="text-xs text-muted-foreground">장보기 추천 매장</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Delivery Sheet */}
      <Sheet open={showDeliverySheet} onOpenChange={setShowDeliverySheet}>
        <SheetContent side="bottom" className="max-h-[80vh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>배달 서비스</SheetTitle>
          </SheetHeader>
          <div className="py-4 space-y-3">
            {services.map((service) => (
              <label
                key={service.id}
                className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer"
              >
                <Checkbox
                  checked={selectedServices.includes(service.id)}
                  onCheckedChange={() => handleToggleService(service.id)}
                />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium" style={{ color: service.color }}>
                      {service.name}
                    </p>
                    <span className="text-xs text-muted-foreground">{service.deliveryTime}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{service.description}</p>
                  <p className="text-xs text-orange-600">최소 주문 {service.minOrder}</p>
                </div>
              </label>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      {/* App Info */}
      <div className="px-4 mt-8 pb-4">
        <div className="text-center text-sm text-gray-500">
          <p>Eat는걸로 v1.0.0</p>
          <p className="mt-1">© 2025 All rights reserved</p>
        </div>
      </div>

      {/* Edit Nickname Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>닉네임 수정</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="nickname" className="text-sm mb-2 block">
              닉네임
            </Label>
            <Input
              id="nickname"
              value={editNickname}
              onChange={(e) => setEditNickname(e.target.value)}
              placeholder="닉네임을 입력하세요"
              maxLength={20}
            />
            <p className="text-xs text-gray-500 mt-2">
              최대 20자까지 입력 가능합니다
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditDialog(false)}
            >
              취소
            </Button>
            <Button
              onClick={handleSaveNickname}
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white"
            >
              저장
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
