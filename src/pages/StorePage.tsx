/**
 * StorePage 컴포넌트 (시안 기반)
 *
 * Kids Mode 가맹점 찾기 페이지
 *
 * **시안 디자인 스펙:**
 * - 검색 바 + 필터 버튼
 * - 카테고리 필터 (전체, 식당, 편의점, 카페)
 * - 현재 위치 버튼
 * - 가게 목록 (카드 형태)
 * - 정렬 기능 (거리순, 평점순, 이름순)
 * - 가맹점 이용 팁
 */

import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/Input';
import {
  Search,
  MapPin,
  Phone,
  Clock,
  Star,
  Heart,
  Navigation,
  Filter,
  Store,
  Utensils,
  Coffee,
  ShoppingBag,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';

/**
 * 가게 정보 인터페이스
 */
interface StoreItem {
  id: string;
  name: string;
  category: string;
  address: string;
  distance: string;
  phone: string;
  hours: string;
  rating: number;
  imageUrl?: string;
  isFavorite: boolean;
  tags: string[];
  lat: number;
  lng: number;
}

/**
 * 가게 목록 데이터
 */
const stores: StoreItem[] = [
  {
    id: '1',
    name: '행복한 밥상',
    category: '한식당',
    address: '서울시 강남구 테헤란로 123',
    distance: '0.3km',
    phone: '02-1234-5678',
    hours: '09:00 - 21:00',
    rating: 4.8,
    imageUrl:
      'https://images.unsplash.com/photo-1711252675894-61e9d797502f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBmb29kfGVufDF8fHx8MTc2MTc5NDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    isFavorite: true,
    tags: ['한식', '영양만점', '인기'],
    lat: 37.5012,
    lng: 127.0396,
  },
  {
    id: '2',
    name: 'GS25 역삼점',
    category: '편의점',
    address: '서울시 강남구 역삼동 456',
    distance: '0.5km',
    phone: '02-2345-6789',
    hours: '24시간',
    rating: 4.2,
    imageUrl:
      'https://images.unsplash.com/photo-1722581248341-de9b34c116bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwc3RvcmUlMjBmcmVzaHxlbnwxfHx8fDE3NjE3Mzc5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isFavorite: false,
    tags: ['편의점', '24시간', '도시락'],
    lat: 37.5012,
    lng: 127.0396,
  },
  {
    id: '3',
    name: '따뜻한 카페',
    category: '카페',
    address: '서울시 강남구 선릉로 789',
    distance: '0.7km',
    phone: '02-3456-7890',
    hours: '08:00 - 22:00',
    rating: 4.5,
    imageUrl:
      'https://images.unsplash.com/photo-1604552914267-90a8d81a4254?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwY29mZmVlJTIwc2hvcHxlbnwxfHx8fDE3NjE3MjU4MDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isFavorite: true,
    tags: ['카페', '샌드위치', '음료'],
    lat: 37.5012,
    lng: 127.0396,
  },
  {
    id: '4',
    name: '맘스터치 강남점',
    category: '패스트푸드',
    address: '서울시 강남구 강남대로 321',
    distance: '0.9km',
    phone: '02-4567-8901',
    hours: '10:00 - 22:00',
    rating: 4.6,
    isFavorite: false,
    tags: ['햄버거', '간식', '세트메뉴'],
    lat: 37.5012,
    lng: 127.0396,
  },
  {
    id: '5',
    name: '신선마트',
    category: '마트',
    address: '서울시 강남구 논현로 654',
    distance: '1.2km',
    phone: '02-5678-9012',
    hours: '08:00 - 23:00',
    rating: 4.3,
    isFavorite: false,
    tags: ['마트', '신선식품', '과일'],
    lat: 37.5012,
    lng: 127.0396,
  },
];

/**
 * 카테고리 목록
 */
const categories = [
  { label: '전체', icon: Store, color: '#6B7280' },
  { label: '식당', icon: Utensils, color: '#EF4444' },
  { label: '편의점', icon: ShoppingBag, color: '#3B82F6' },
  { label: '카페', icon: Coffee, color: '#F59E0B' },
];

/**
 * StorePage 컴포넌트
 *
 * Kids Mode에서 급식카드를 사용할 수 있는 가맹점을 찾는 페이지입니다.
 * 검색, 카테고리 필터, 정렬 기능을 제공합니다.
 *
 * @returns {React.ReactElement} StorePage UI
 *
 * @example
 * ```tsx
 * <StorePage />
 * ```
 */
export function StorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'name'>('distance');
  const [storeList, setStoreList] = useState<StoreItem[]>(stores);

  /**
   * 즐겨찾기 토글
   */
  const toggleFavorite = (storeId: string) => {
    setStoreList((prev) =>
      prev.map((store) =>
        store.id === storeId ? { ...store, isFavorite: !store.isFavorite } : store
      )
    );
  };

  /**
   * 카테고리 변경
   */
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  /**
   * 현재 위치 찾기
   */
  const handleCurrentLocation = () => {
    console.log('현재 위치 기준으로 가맹점 찾기');
  };

  /**
   * 길찾기
   */
  const handleNavigation = (storeName: string) => {
    console.log(`${storeName}까지 길안내`);
  };

  /**
   * 정렬 방식 변경
   */
  const handleSort = () => {
    const nextSort =
      sortBy === 'distance' ? 'rating' : sortBy === 'rating' ? 'name' : 'distance';
    setSortBy(nextSort);
  };

  /**
   * 필터링된 가게 목록
   */
  const filteredStores = storeList
    .filter((store) => {
      const matchesSearch =
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === '전체' ||
        (selectedCategory === '식당' && store.category.includes('식당')) ||
        store.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'distance') {
        return parseFloat(a.distance) - parseFloat(b.distance);
      } else if (sortBy === 'rating') {
        return b.rating - a.rating;
      } else {
        return a.name.localeCompare(b.name);
      }
    });

  const sortLabel =
    sortBy === 'distance' ? '거리순' : sortBy === 'rating' ? '평점순' : '이름순';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-gray-900 mb-2">가맹점 찾기</h1>
        <p className="text-gray-600">급식카드를 쓸 수 있는 곳을 찾아봐요</p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="가맹점 이름이나 주소를 검색하세요"
            className="pl-10 h-12 border-2"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button
          size="icon"
          className="h-12 w-12 bg-green-500 hover:bg-green-600"
          onClick={() => console.log('필터 열기')}
        >
          <Filter className="w-5 h-5" />
        </Button>
      </div>

      {/* Category Filter */}
      <div className="grid grid-cols-4 gap-3">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center justify-center ${
              selectedCategory === category.label
                ? 'bg-green-500 border-green-500 text-white'
                : 'bg-white border-gray-200 hover:border-green-300'
            }`}
            onClick={() => handleCategoryChange(category.label)}
          >
            <category.icon
              className="w-6 h-6 mb-1"
              style={{
                color: selectedCategory === category.label ? 'white' : category.color,
              }}
            />
            <p className="text-sm text-center">{category.label}</p>
          </button>
        ))}
      </div>

      {/* Current Location Button */}
      <Button
        className="w-full h-12 bg-blue-500 hover:bg-blue-600"
        onClick={handleCurrentLocation}
      >
        <Navigation className="w-5 h-5 mr-2" />
        현재 위치에서 찾기
      </Button>

      {/* Store List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">가까운 가맹점</h3>
          <Button variant="ghost" size="sm" onClick={handleSort}>
            {sortLabel} ▼
          </Button>
        </div>

        <div className="space-y-4">
          {filteredStores.map((store) => (
            <Card
              key={store.id}
              className="p-4 border-2 hover:border-green-300 hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="flex gap-4">
                {store.imageUrl && (
                  <ImageWithFallback
                    src={store.imageUrl}
                    alt={store.name}
                    className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-gray-900 mb-1">{store.name}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {store.category}
                      </Badge>
                    </div>
                    <button className="p-2" onClick={() => toggleFavorite(store.id)}>
                      <Heart
                        className={`w-5 h-5 ${
                          store.isFavorite
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="space-y-1 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{store.address}</span>
                      <Badge className="bg-green-100 text-green-700 text-xs">
                        {store.distance}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{store.hours}</span>
                    </div>
                    {store.phone && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{store.phone}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">{store.rating}</span>
                      </div>
                      <div className="flex gap-1">
                        {store.tags?.slice(0, 2).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                      onClick={() => handleNavigation(store.name)}
                    >
                      길찾기
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Tips */}
      <Card className="p-6 border-2 bg-gradient-to-br from-orange-50 to-yellow-50">
        <h3 className="text-gray-900 mb-3">💡 가맹점 이용 팁</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            <span>
              가맹점에서 <strong>급식카드</strong>를 보여주고 결제하세요
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            <span>
              한 끼 <strong>최대 9,000원</strong>까지 사용할 수 있어요
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            <span>
              영양 균형을 위해 <strong>식당</strong>을 자주 이용해보세요
            </span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
