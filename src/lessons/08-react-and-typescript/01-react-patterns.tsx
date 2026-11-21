import React, { useState, useRef } from 'react';

/**
 * ============================================================================
 * فصل ۸: الگوهای کاربردی تایپ‌اسکریپت در ری‌اکت (React + TypeScript)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// ۱. تایپ‌گذاری پراپ‌های کامپوننت (Component Props)
// ----------------------------------------------------------------------------

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'danger';
  isDisabled?: boolean;
  // تایپ تابع کال‌بک رویداد کلیک:
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  // برای کامپوننت‌هایی که فرزند می‌پذیرند:
  children?: React.ReactNode;
}

export function CustomButton({
  label,
  variant = 'primary',
  isDisabled = false,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {label}
      {children}
    </button>
  );
}

// ----------------------------------------------------------------------------
// ۲. تایپ‌گذاری هوک‌ها (Hooks: useState, useRef)
// ----------------------------------------------------------------------------

export type UserSession = {
  username: string;
  token: string;
};

export function UserProfileCard() {
  // اگر مقدار اولیه null باشد، باید به صورت جنریک مشخص کنیم که در آینده می‌تواند UserSession شود:
  const [session, setSession] = useState<UserSession | null>(null);

  // تایپ‌گذاری دقیق رف برای المان‌های HTML:
  const inputRef = useRef<HTMLInputElement>(null);

  // تایپ هندلر فرم (FormEvent):
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputRef.current) {
      const enteredValue = inputRef.current.value;
      setSession({ username: enteredValue, token: 'xyz123' });
    }
  };

  // تایپ هندلر ورودی (ChangeEvent):
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('ورودی کاربر:', e.target.value);
  };

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>پروفایل کاربر</h3>
      {session ? (
        <p>خوش آمدید، {session.username}</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            placeholder="نام کاربری را وارد کنید"
            onChange={handleInputChange}
          />
          <button type="submit">ورود</button>
        </form>
      )}
    </div>
  );
}
