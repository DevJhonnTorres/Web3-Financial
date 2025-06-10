import { useAuth } from '@/components/AuthProvider';
import { AuthForm } from '@/components/AuthForm';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black relative">
        <AnimatedBackground />
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <AuthForm onSuccess={() => navigate('/dashboard')} />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}