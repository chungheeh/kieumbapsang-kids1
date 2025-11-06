import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Character } from '../components/Character';

interface AdditionalInfoPageProps {
  onComplete: () => void;
}

export const AdditionalInfoPage: React.FC<AdditionalInfoPageProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    birthDate: '',
    gender: '',
    height: '',
    weight: '',
    favoriteFood: '',
    allergies: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  return (
    <div className="min-h-screen kids-mode p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header with Character */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Character 
              name="bunny"
              size="lg"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">
              거의 다 왔어요! 🎉
            </h1>
            <p className="text-gray-600">
              더 나은 서비스를 위해 몇 가지만 알려주세요
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card-rounded p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Birth Date */}
            <div>
              <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-2">
                생년월일 📅
              </label>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                성별 👦👧
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">선택하세요</option>
                <option value="male">남자</option>
                <option value="female">여자</option>
                <option value="other">기타</option>
              </select>
            </div>

            {/* Height */}
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-2">
                키 (cm) 📏
              </label>
              <input
                id="height"
                name="height"
                type="number"
                value={formData.height}
                onChange={handleChange}
                className="input-field"
                placeholder="예: 140"
                min="50"
                max="250"
              />
            </div>

            {/* Weight */}
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                몸무게 (kg) ⚖️
              </label>
              <input
                id="weight"
                name="weight"
                type="number"
                value={formData.weight}
                onChange={handleChange}
                className="input-field"
                placeholder="예: 35"
                min="10"
                max="200"
              />
            </div>
          </div>

          {/* Favorite Food */}
          <div>
            <label htmlFor="favoriteFood" className="block text-sm font-medium text-gray-700 mb-2">
              좋아하는 음식 🍕 (선택사항)
            </label>
            <input
              id="favoriteFood"
              name="favoriteFood"
              type="text"
              value={formData.favoriteFood}
              onChange={handleChange}
              className="input-field"
              placeholder="예: 피자, 떡볶이, 치킨"
            />
          </div>

          {/* Allergies */}
          <div>
            <label htmlFor="allergies" className="block text-sm font-medium text-gray-700 mb-2">
              알레르기 정보 ⚠️ (선택사항)
            </label>
            <textarea
              id="allergies"
              name="allergies"
              value={formData.allergies}
              onChange={handleChange}
              className="input-field min-h-[100px] resize-none"
              placeholder="예: 땅콩, 우유, 계란"
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1 h-12"
              onClick={onComplete}
            >
              나중에 하기
            </Button>
            <Button
              type="submit"
              className="flex-1 h-12 gradient-green text-white shadow-lg btn-animation"
            >
              시작하기 🚀
            </Button>
          </div>
        </form>

        {/* Privacy Notice */}
        <p className="text-center text-xs text-gray-500">
          입력하신 정보는 안전하게 보호되며,
          <br />
          맞춤형 영양 관리 서비스 제공에만 사용됩니다.
        </p>
      </div>
    </div>
  );
};
