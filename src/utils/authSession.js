import { api, setAuthToken } from '../api';

/**
 * Persists authenticated user state and profile completeness, notifies listeners,
 * and navigates to role selection.
 */
export async function completeAuthSession(response, navigate) {
  setAuthToken(response.token);
  localStorage.setItem('authUser', JSON.stringify(response.user));
  localStorage.removeItem('userProfileData');
  localStorage.setItem('isAuthenticated', 'true');
  localStorage.setItem('userRole', response.user.role);

  let profileComplete = response.isProfileComplete;
  try {
    const profileData = await api.profile.get();
    const hasProfile = Boolean(profileData && Object.keys(profileData).length > 0);
    if (hasProfile) {
      localStorage.setItem('userProfileData', JSON.stringify(profileData));
    }
    if (typeof profileComplete !== 'boolean') {
      profileComplete = hasProfile;
    }
  } catch {
    if (typeof profileComplete !== 'boolean') {
      profileComplete = false;
    }
  }

  localStorage.setItem('isProfileComplete', profileComplete ? 'true' : 'false');
  window.dispatchEvent(new Event('storage'));
  window.dispatchEvent(new Event('profileUpdated'));
  navigate('/role-selection', { replace: true });
}
