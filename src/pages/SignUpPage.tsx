import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

interface SignUpPageProps {
  onSignUp: () => void;
  onBack: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUp, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password === formData.confirmPassword) {
      onSignUp();
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  return (
    <div className="min-h-screen gradient-welcome flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8">
        {/* Back Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          className="absolute top-6 left-6"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">회원가입</h1>
          <p className="text-gray-600">건강한 성장을 함께 시작해요</p>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                이름
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="홍길동"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                이메일
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="example@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                비밀번호
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="비밀번호 (8자 이상)"
                minLength={8}
                required
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                비밀번호 확인
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="input-field"
                placeholder="비밀번호를 다시 입력하세요"
                minLength={8}
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start">
              <input
                id="terms"
                type="checkbox"
                className="mt-1 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                required
              />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                <span className="text-green-600 underline cursor-pointer">서비스 이용약관</span>과{" "}
                <span className="text-green-600 underline cursor-pointer">개인정보 처리방침</span>에 동의합니다.
              </label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 gradient-green text-white shadow-lg btn-animation"
            >
              회원가입
            </Button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50 text-gray-500">
              또는
            </span>
          </div>
        </div>

        {/* Social Sign Up */}
        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            className="w-full h-12"
            onClick={() => console.log('Google signup')}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-5 h-5 mr-2"
            />
            Google로 시작하기
          </Button>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          이미 계정이 있으신가요?{" "}
          <button
            onClick={onBack}
            className="text-green-600 font-medium hover:underline"
          >
            로그인
          </button>
        </p>
      </div>
    </div>
  );
};
