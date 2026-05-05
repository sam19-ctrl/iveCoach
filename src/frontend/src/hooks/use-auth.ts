import { createActor } from "@/backend";
import type { UserProfile } from "@/backend";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect, useRef, useState } from "react";

export type AuthProfile = UserProfile;

export function useAuth() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);

  const principal = identity?.getPrincipal();
  const principalText = principal?.toText();
  const isAuthenticated = loginStatus === "success" && !!identity;

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState<boolean | null>(null);
  const lastCheckedPrincipal = useRef<string | null>(null);

  // After login succeeds, check registration and load profile
  useEffect(() => {
    if (!isAuthenticated || !actor || isFetching) return;
    const currentPrincipal = principalText ?? null;
    if (currentPrincipal === lastCheckedPrincipal.current) return;
    lastCheckedPrincipal.current = currentPrincipal;

    let cancelled = false;
    setProfileLoading(true);

    (async () => {
      try {
        const registered = await actor.isRegistered();
        if (cancelled) return;
        setIsRegistered(registered);
        if (registered) {
          const profile = await actor.getMyProfile();
          if (!cancelled) setUserProfile(profile);
        } else {
          setUserProfile(null);
        }
      } catch {
        if (!cancelled) {
          setIsRegistered(false);
          setUserProfile(null);
        }
      } finally {
        if (!cancelled) setProfileLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, actor, isFetching, principalText]);

  // Clear state on logout
  useEffect(() => {
    if (loginStatus === "initializing" || loginStatus === "loginError") {
      setUserProfile(null);
      setIsRegistered(null);
      lastCheckedPrincipal.current = null;
    }
  }, [loginStatus]);

  const handleLogin = useCallback(() => {
    login();
  }, [login]);

  const handleLogout = useCallback(() => {
    clear();
    setUserProfile(null);
    setIsRegistered(null);
    lastCheckedPrincipal.current = null;
  }, [clear]);

  const isAdmin = userProfile?.role === "admin";
  const isLoading =
    loginStatus === "logging-in" ||
    (isAuthenticated && isFetching) ||
    profileLoading;

  return {
    isAuthenticated,
    isLoading,
    profileLoading,
    loginStatus,
    identity,
    principal,
    principalText,
    login: handleLogin,
    logout: handleLogout,
    userProfile,
    setUserProfile,
    isRegistered,
    isAdmin,
    actor,
  };
}
