export interface UserProfile {
  id: string;
  fullName: string;
  schoolName: string;
  grade: number;
  createdAt: string;
}

export interface AuthState {
  user: UserProfile | null;
  session: { accessToken: string; refreshToken: string } | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
