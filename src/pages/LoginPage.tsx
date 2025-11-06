import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
  onSignUp: () => void;
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSignUp, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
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
          <h1 className="text-3xl font-bold text-gray-900">다시 만나서 반가워요!</h1>
          <p className="text-gray-600">계정에 로그인하세요</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                이메일
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="비밀번호를 입력하세요"
                required
              />
            </div>

            <div className="text-right">
              <button
                type="button"
                className="text-sm text-green-600 hover:underline"
              >
                비밀번호를 잊으셨나요?
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-12 gradient-green text-white shadow-lg btn-animation"
          >
            로그인
          </Button>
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

        {/* Social Login */}
        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            className="w-full h-12"
            onClick={() => console.log('Google login')}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-5 h-5 mr-2"
            />
            Google로 로그인
          </Button>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-gray-600">
          계정이 없으신가요?{" "}
          <button
            onClick={onSignUp}
            className="text-green-600 font-medium hover:underline"
          >
            회원가입
          </button>
        </p>
      </div>
    </div>
  );
};
