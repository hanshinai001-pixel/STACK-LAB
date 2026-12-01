import React, { useState } from 'react';
import { User } from '../types/burger';
import { X, LogIn, UserPlus, Sparkles, Eye, EyeOff } from 'lucide-react';
import { playSound } from '../utils/audio';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

const CHEF_EMOJIS = ['👨‍🍳', '👩‍🍳', '🍔', '🥩', '🧀', '🥑', '🔥', '🚀'];
const ROLE_TITLES = [
  '수제버거 마스터 셰프',
  '벌크업 버거 연구원',
  '성수동 버거 힙스터',
  '캠퍼스 미식 탐험가',
  '스택 랩 수습 연구원',
];

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [tab, setTab] = useState<'login' | 'signup'>('login');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('👨‍🍳');
  const [selectedRole, setSelectedRole] = useState(ROLE_TITLES[0]);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('이메일과 비밀번호를 모두 입력해 주세요.');
      playSound('warning');
      return;
    }

    try {
      const storedUsers: Array<User & { password?: string }> = JSON.parse(
        localStorage.getItem('stacklab_users') || '[]'
      );
      const user = storedUsers.find((u) => u.email === email && u.password === password);

      if (user) {
        const loggedUser: User = {
          id: user.id,
          email: user.email,
          name: user.name,
          avatarEmoji: user.avatarEmoji || '👨‍🍳',
          roleTitle: user.roleTitle || '수제버거 셰프',
          createdAt: user.createdAt,
        };
        localStorage.setItem('stacklab_current_user', JSON.stringify(loggedUser));
        playSound('cash');
        onLoginSuccess(loggedUser);
        onClose();
      } else {
        // If not found in mock store, create or show error
        setErrorMsg('등록되지 않은 사용자이거나 비밀번호가 일치하지 않습니다.');
        playSound('remove');
      }
    } catch {
      setErrorMsg('로그인 처리 중 오류가 발생했습니다.');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || !name.trim()) {
      setErrorMsg('모든 필수 정보를 입력해 주세요.');
      playSound('warning');
      return;
    }

    try {
      const storedUsers: Array<User & { password?: string }> = JSON.parse(
        localStorage.getItem('stacklab_users') || '[]'
      );

      if (storedUsers.some((u) => u.email === email)) {
        setErrorMsg('이미 가입된 이메일 주소입니다.');
        playSound('warning');
        return;
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        email: email.trim(),
        name: name.trim(),
        avatarEmoji: selectedEmoji,
        roleTitle: selectedRole,
        createdAt: Date.now(),
      };

      storedUsers.push({ ...newUser, password: password.trim() });
      localStorage.setItem('stacklab_users', JSON.stringify(storedUsers));
      localStorage.setItem('stacklab_current_user', JSON.stringify(newUser));

      playSound('cash');
      onLoginSuccess(newUser);
      onClose();
    } catch {
      setErrorMsg('회원가입 처리 중 오류가 발생했습니다.');
    }
  };

  const handleGuestLogin = () => {
    const guestUser: User = {
      id: `guest_${Date.now()}`,
      email: 'guest@stacklab.studio',
      name: '게스트 셰프',
      avatarEmoji: '🍔',
      roleTitle: '스택 랩 수습 연구원',
      createdAt: Date.now(),
    };

    localStorage.setItem('stacklab_current_user', JSON.stringify(guestUser));
    playSound('cash');
    onLoginSuccess(guestUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-[calc(100vw-24px)] sm:max-w-md bg-[#1C1714] border border-white/10 rounded-3xl p-4 sm:p-8 shadow-2xl relative text-amber-50">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="로그인 창 닫기"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-[#120F0D] flex items-center justify-center mx-auto text-2xl font-bold shadow-lg shadow-amber-400/20 mb-3">
            🍔
          </div>
          <h3 className="font-display text-2xl tracking-wide">STACK LAB CHEF PASS</h3>
          <p className="text-xs text-white/50">
            로그인하여 나만의 수제버거 레시피를 전 세계 크루와 공유해 보세요!
          </p>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-1 bg-[#120F0D] p-1 rounded-2xl border border-white/5 mb-6 text-xs font-bold font-mono">
          <button
            onClick={() => {
              setTab('login');
              setErrorMsg('');
              setShowPassword(false);
              playSound('pop');
            }}
            className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              tab === 'login'
                ? 'bg-amber-400 text-[#120F0D] shadow-sm font-extrabold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>로그인</span>
          </button>
          <button
            onClick={() => {
              setTab('signup');
              setErrorMsg('');
              setShowPassword(false);
              playSound('pop');
            }}
            className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              tab === 'signup'
                ? 'bg-amber-400 text-[#120F0D] shadow-sm font-extrabold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>간편 회원가입</span>
          </button>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {/* Forms */}
        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1">이메일 주소</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="chef@stacklab.studio"
                className="w-full px-4 py-3 rounded-xl bg-[#120F0D] border border-white/10 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1">비밀번호</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-11 py-3 rounded-xl bg-[#120F0D] border border-white/10 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowPassword((prev) => !prev);
                    playSound('pop');
                  }}
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                  title={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-lg text-white/55 hover:text-amber-400 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-amber-400 text-[#120F0D] font-extrabold text-sm hover:bg-amber-300 active:scale-95 transition-all shadow-lg shadow-amber-400/20"
            >
              로그인하기
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1">셰프 닉네임</label>
              <input
                type="text"
                required
                maxLength={16}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="예: 성수동버거킹"
                className="w-full px-4 py-2.5 rounded-xl bg-[#120F0D] border border-white/10 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1">이메일 주소</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="chef@stacklab.studio"
                className="w-full px-4 py-2.5 rounded-xl bg-[#120F0D] border border-white/10 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1">비밀번호</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-11 py-2.5 rounded-xl bg-[#120F0D] border border-white/10 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowPassword((prev) => !prev);
                    playSound('pop');
                  }}
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                  title={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-lg text-white/55 hover:text-amber-400 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Avatar & Role selection */}
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5">
                셰프 아바타 선택
              </label>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {CHEF_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => {
                      setSelectedEmoji(emoji);
                      playSound('pop');
                    }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 transition-transform cursor-pointer ${
                      selectedEmoji === emoji
                        ? 'bg-amber-400 text-[#120F0D] scale-105 shadow'
                        : 'bg-[#120F0D] hover:bg-white/10'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-white/60 mb-1">셰프 칭호</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#120F0D] border border-white/10 text-xs text-amber-50 focus:outline-none focus:border-amber-400"
              >
                {ROLE_TITLES.map((role) => (
                  <option key={role} value={role} className="bg-[#120F0D] text-white">
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-amber-400 text-[#120F0D] font-extrabold text-sm hover:bg-amber-300 active:scale-95 transition-all shadow-lg shadow-amber-400/20"
            >
              회원가입 완료 및 로그인
            </button>
          </form>
        )}

        {/* Quick Guest Login option */}
        <div className="mt-6 pt-5 border-t border-white/10 text-center">
          <p className="text-xs text-white/40 mb-3">계정 없이 바로 테스트해보고 싶다면?</p>
          <button
            type="button"
            onClick={handleGuestLogin}
            className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-amber-400 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>⚡ 게스트 셰프로 1초 빠른 로그인</span>
          </button>
        </div>
      </div>
    </div>
  );
};
