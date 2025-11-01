/**
 * GrowthPage 컴포넌트 (시안 기반)
 *
 * Kids Mode 성장기록 페이지
 *
 * **시안 디자인 스펙:**
 * - 현재 측정값: 키, 체중, BMI (3열 그리드)
 * - 새로운 측정 기록 버튼 및 다이얼로그
 * - GrowthCharts: 성장 차트 슬라이더
 * - 성장 마일스톤: 3개 마일스톤
 * - 건강 팁: 3개 팁
 */

import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  TrendingUp,
  Ruler,
  Weight,
  Calendar,
  Plus,
  Award,
  Save,
} from 'lucide-react';
import { GrowthCharts } from '../components/GrowthCharts';

/**
 * 성장 마일스톤 데이터
 */
const milestones = [
  {
    date: '2025-10',
    title: '건강한 성장 구간 진입',
    description: 'BMI가 정상 범위에 도달했어요',
    icon: Award,
    color: '#10B981',
  },
  {
    date: '2025-07',
    title: '5cm 성장',
    description: '지난 6개월 동안 쑥쑥 자랐어요',
    icon: TrendingUp,
    color: '#3B82F6',
  },
  {
    date: '2025-04',
    title: '체중 안정화',
    description: '건강한 체중을 유지하고 있어요',
    icon: Weight,
    color: '#8B5CF6',
  },
];

/**
 * GrowthPage 컴포넌트
 *
 * Kids Mode에서 아이의 성장 기록을 확인하고 관리하는 페이지입니다.
 * 키, 체중, BMI 정보와 성장 차트, 마일스톤, 건강 팁을 제공합니다.
 *
 * @returns {React.ReactElement} GrowthPage UI
 *
 * @example
 * ```tsx
 * <GrowthPage />
 * ```
 */
export function GrowthPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newHeight, setNewHeight] = useState('');
  const [newWeight, setNewWeight] = useState('');

  /**
   * 새로운 측정값 저장 핸들러
   */
  const handleAddMeasurement = () => {
    // TODO: 측정값 저장 로직
    console.log('Height:', newHeight, 'Weight:', newWeight);
    setIsDialogOpen(false);
    setNewHeight('');
    setNewWeight('');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-gray-900 mb-2">성장 기록</h1>
        <p className="text-gray-600">내가 얼마나 자랐는지 확인해봐요!</p>
      </div>

      {/* Current Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 border-2 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-2">
              <Ruler className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 mb-1">현재 키</p>
            <p className="text-2xl text-gray-900 font-semibold">145cm</p>
            <Badge className="mt-2 bg-blue-500 text-white">+2cm</Badge>
          </div>
        </Card>

        <Card className="p-4 border-2 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-2">
              <Weight className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 mb-1">현재 체중</p>
            <p className="text-2xl text-gray-900 font-semibold">38kg</p>
            <Badge className="mt-2 bg-purple-500 text-white">+1kg</Badge>
          </div>
        </Card>

        <Card className="p-4 border-2 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 mb-1">BMI</p>
            <p className="text-2xl text-gray-900 font-semibold">18.1</p>
            <Badge className="mt-2 bg-green-500 text-white">정상</Badge>
          </div>
        </Card>
      </div>

      {/* Add New Measurement */}
      <Card className="p-6 border-2 border-dashed border-green-300 bg-green-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-gray-900">새로운 측정 기록하기</h3>
              <p className="text-sm text-gray-600">한 달에 한 번 키와 체중을 재보세요</p>
            </div>
          </div>
          <Button
            className="bg-green-500 hover:bg-green-600 whitespace-nowrap flex-shrink-0"
            onClick={() => setIsDialogOpen(true)}
          >
            기록하기
          </Button>
        </div>
      </Card>

      {/* Growth Charts Slider */}
      <GrowthCharts />

      {/* Growth Milestones */}
      <Card className="p-6 border-2">
        <h3 className="text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-600" />
          성장 마일스톤
        </h3>
        <div className="space-y-4">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="flex gap-4 p-4 border-2 border-gray-100 rounded-xl hover:border-green-200 hover:bg-green-50/50 transition-all"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${milestone.color}20` }}
              >
                <milestone.icon className="w-6 h-6" style={{ color: milestone.color }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-gray-900">{milestone.title}</h4>
                  <Badge variant="secondary" className="text-xs">
                    <Calendar className="w-3 h-3 mr-1" />
                    {milestone.date}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Growth Tips */}
      <Card className="p-6 border-2 bg-gradient-to-br from-yellow-50 to-orange-50">
        <h3 className="text-gray-900 mb-4">🌱 건강하게 자라는 팁</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 text-white">
              1
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">균형 잡힌 식사</h4>
              <p className="text-sm text-gray-600">고기, 채소, 과일을 골고루 먹어요</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 text-white">
              2
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">충분한 수면</h4>
              <p className="text-sm text-gray-600">
                성장호르몬은 자는 동안 나와요 (9-10시간)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 text-white">
              3
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">규칙적인 운동</h4>
              <p className="text-sm text-gray-600">
                줄넘기, 농구 같은 운동이 키 크는데 좋아요
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Add Measurement Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>새로운 측정 기록하기</DialogTitle>
            <DialogDescription>키와 체중을 입력해주세요.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                <Ruler className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <Label htmlFor="height" className="text-sm text-gray-600 mb-1">
                  키 (cm)
                </Label>
                <Input
                  id="height"
                  type="number"
                  value={newHeight}
                  onChange={(e) => setNewHeight(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-2">
                <Weight className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <Label htmlFor="weight" className="text-sm text-gray-600 mb-1">
                  체중 (kg)
                </Label>
                <Input
                  id="weight"
                  type="number"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Button
              className="bg-green-500 hover:bg-green-600"
              onClick={handleAddMeasurement}
            >
              <Save className="w-4 h-4 mr-2" />
              저장하기
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
