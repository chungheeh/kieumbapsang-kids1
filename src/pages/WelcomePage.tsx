import React from 'react';
import { Button } from '../components/ui/Button';
import { ChevronRight } from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen gradient-welcome flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-10">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold text-gray-900">키움밥상</h1>
          <div className="space-y-2">
            <p className="text-xl text-gray-600">
              아동급식카드로 건강한 식사를,
            </p>
            <p className="text-xl text-gray-600">
              똑똑한 영양 관리를 시작하세요
            </p>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-green-200 text-center">
          <p className="text-sm text-gray-600">
            안전하고 건강한 성장을 위한 서비스입니다
          </p>
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-6">
          <Button
            onClick={onGetStarted}
            className="w-full h-14 gradient-green text-white shadow-lg btn-animation text-lg"
          >
            시작하기
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-sm text-gray-500">
            이미 계정이 있나요?{" "}
            <button
              onClick={onGetStarted}
              className="text-green-600 hover:underline hover:scale-105 active:scale-95 transition-transform duration-200 inline-block"
            >
              로그인하기
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
