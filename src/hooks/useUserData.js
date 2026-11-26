import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  DEFAULT_USER_PROFILE,
  subscribeCustomCategories,
  subscribeUserProfile,
} from '../services/userService';

export function useUserData() {
  const { user } = useAuth();
  const { setTheme } = useTheme();
  const [profile, setProfile] = useState(DEFAULT_USER_PROFILE);
  const [customCategories, setCustomCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) {
      setProfile(DEFAULT_USER_PROFILE);
      setCustomCategories([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const unsubProfile = subscribeUserProfile(
      user.uid,
      (data) => {
        setProfile(data);
        if (data.theme) setTheme(data.theme);
        setLoading(false);
      },
      (err) => {
        console.error('Profile listener error:', err);
        setLoading(false);
      }
    );
    const unsubCategories = subscribeCustomCategories(
      user.uid,
      (cats) => setCustomCategories(cats),
      (err) => console.error('Categories listener error:', err)
    );
    return () => {
      unsubProfile();
      unsubCategories();
    };
  }, [user?.uid]);

  return { profile, customCategories, loading };
}
