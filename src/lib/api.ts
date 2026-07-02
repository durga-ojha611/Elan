import axios from 'axios';

// The backend is assumed to be running on localhost:5001 or as defined in env
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Required for httpOnly cookies (refresh token)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach guest session id to cart requests & Bearer token if authenticated
api.interceptors.request.use(
  async (config) => {
    // Dynamic imports to avoid circular dependency issues
    const { useSessionStore } = await import('@/store/useSessionStore');
    const { useAuthStore } = await import('@/store/useAuthStore');
    
    const store = useSessionStore.getState();
    const authStore = useAuthStore.getState();

    // 1. Create local UUID if none exists
    store.initializeGuestSession();

    const guestSessionId = useSessionStore.getState().guestSessionId;

    // 2. For cart requests: register the UUID with the backend first, then attach header
    if (guestSessionId && config.url?.includes('/cart')) {
      await store.ensureRegistered();
      config.headers['x-guest-session-id'] = guestSessionId;
    }

    // 3. Attach Authorization header if authenticated
    if (authStore.accessToken) {
      config.headers['Authorization'] = `Bearer ${authStore.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Catch 401 and try to refresh token automatically
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is 401 Unauthorized and we haven't already retried this request
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to refresh the token using the HTTP-only cookie
        const { data } = await axios.post<{ status: string; accessToken: string }>(
          `${API_URL}/auth/refresh-token`,
          {},
          { withCredentials: true }
        );

        const newToken = data.accessToken;

        // Save new token to auth store
        const { useAuthStore } = await import('@/store/useAuthStore');
        const user = useAuthStore.getState().user;
        if (user && newToken) {
          useAuthStore.getState().login(user, newToken);
        }

        // Retry the original request with the new token
        originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        if (typeof window !== 'undefined') {
          console.error("Session expired. Please log in again.");
          // Clear auth state on refresh failure
          const { useAuthStore } = await import('@/store/useAuthStore');
          useAuthStore.getState().logout();
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
