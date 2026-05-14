import React, { useState } from 'react';
import { signInWithGoogle, signInWithEmail, signUp } from '../lib/auth';

interface SubmitLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
}

export default function SubmitLoginModal({
  isOpen,
  onClose,
  onLoginSuccess,
}: SubmitLoginModalProps) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();
      onLoginSuccess?.();
    } catch (error) {
      console.error('Google login failed:', error);
      alert('Google login failed. Please try again.');
      setLoading(false);
    }
  };
  const handleEmailLogin = async () => {
    if (!email) {
      alert('이메일을 입력해주세요');
      return;
    }

    const password = '123456'; // 테스트용 고정 비밀번호

    try {
      setLoading(true);

      // 1️⃣ 로그인 먼저 시도
      await signInWithEmail(email, password);
    } catch (error) {
      try {
        // 2️⃣ 실패하면 회원가입
        await signUp(email, password);

        // 3️⃣ 회원가입 후 다시 로그인
        await signInWithEmail(email, password);
      } catch (signupError) {
        console.error('Signup failed:', signupError);
        alert(
          `이메일 로그인 실패\n\n${
            signupError instanceof Error
              ? signupError.message
              : '알 수 없는 오류'
          }`
        );
        setLoading(false);
        return;
      }
    }

    // 4️⃣ 성공
    onLoginSuccess?.();
  };
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        padding: '24px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '360px',
          borderRadius: '28px',
          background:
            'linear-gradient(180deg, rgba(18,18,28,0.96) 0%, rgba(24,24,38,0.96) 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 18px 48px rgba(0,0,0,0.38)',
          padding: '24px 20px 18px',
          color: '#ffffff',
          position: 'relative',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
      >
        <button
          onClick={onClose}
          disabled={loading}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '36px',
            height: '36px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.14)',
            background: 'rgba(255,255,255,0.04)',
            color: '#fff',
            fontSize: '22px',
            lineHeight: 1,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
          }}
        >
          ×
        </button>

        <div
          style={{
            fontSize: '18px',
            fontWeight: 800,
            textAlign: 'center',
            marginTop: '10px',
            marginBottom: '14px',
            letterSpacing: '-0.02em',
          }}
        >
          Please Log In
        </div>

        <div
          style={{
            fontSize: '14px',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.76)',
            textAlign: 'center',
            marginBottom: '22px',
          }}
        >
          로그인 후 오디션을 업로드할 수 있습니다.
          <br />
          계속하려면 로그인 해주세요.
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          style={{
            width: '100%',
            height: '52px',
            borderRadius: '18px',
            border: 'none',
            background: '#ff2b54',
            color: '#ffffff',
            fontSize: '18px',
            fontWeight: 800,
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 10px 24px rgba(255, 43, 84, 0.35)',
            marginBottom: '12px',
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? 'Connecting...' : 'Continue with Google'}
        </button>

        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onTouchStart={(e) => {
            e.stopPropagation();
            e.currentTarget.focus();
          }}
          onClick={(e) => {
            e.stopPropagation();
            e.currentTarget.focus();
          }}
          disabled={loading}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '14px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(255,255,255,0.05)',
            color: '#fff',
            padding: '0 12px',
            marginBottom: '10px',
            fontSize: '15px',
            outline: 'none',
            boxSizing: 'border-box',
            opacity: loading ? 0.6 : 1,
          }}
        />

        <button
          onClick={handleEmailLogin}
          disabled={loading}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '14px',
            border: 'none',
            background: '#3b82f6',
            color: '#fff',
            fontSize: '16px',
            fontWeight: 700,
            marginBottom: '12px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1,
          }}
        >
          Continue with Email
        </button>

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!loading) {
              handleEmailLogin();
            }
          }}
          disabled={false}
          style={{
            width: '100%',
            height: '50px',
            borderRadius: '18px',
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(255,255,255,0.04)',
            color: '#ffffff',
            fontSize: '17px',
            fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
