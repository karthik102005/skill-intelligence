import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { UserRole } from '@skill-intelligence/contracts';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-light-surface flex items-center justify-center p-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-sm">
          <div className="w-8 h-8 rounded-full border-2 border-light-primary border-t-transparent animate-spin" />
          <p className="font-body text-body-md text-light-on-surface-variant">Verifying session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return <>{children}</>;
}
