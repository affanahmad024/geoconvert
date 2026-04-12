const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Interfaces
export interface CRSResult {
  code: string;
  name: string;
  area: string;
  type: string;
  unit: string;
}

export interface JobResult {
  file_name: string;
  source_crs: string;
  target_crs: string;
  id: number;
  user_id: number;
  row_count: number;
  status: string;
  created_at: string;
  error_message?: string;
  preview_data?: Record<string, unknown>[];
  result_path?: string;
  _csvText?: string; // frontend-only: set when backend returns CSV directly
}

export interface User {
  id: number;
  email: string;
  full_name: string | null;
  company: string | null;
  tier: 'free' | 'basic' | 'pro' | 'premium';
  is_active: boolean;
  is_email_verified: boolean;
  created_at: string;
}

export interface UsageStats {
  rows_used_this_month: number;
  rows_used_total: number;
  tier_limit: number | string;
  remaining: number | string;
  reset_date: string | null;
  tier: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

// Helper to get auth header
function getAuthHeader(): HeadersInit {
  const token = localStorage.getItem('access_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

// Helper for API requests
async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(errorData.detail || errorData.msg || `Error: ${res.status}`);
  }

  return await res.json();
}

export const api = {
  // Auth
  async login(email: string, password: string): Promise<LoginResponse> {
    const formData = new URLSearchParams();
    formData.append('username', email);  // FastAPI OAuth2 uses "username" field
    formData.append('password', password);

    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ msg: 'Login failed' }));
      const detail = errorData.detail;
      throw new Error(
        errorData.msg ||
        (typeof detail === 'string' ? detail : 'Login failed')
      );
    }

    const data = await res.json();
    localStorage.setItem('access_token', data.access_token);
    return data;
  },

  async register(email: string, password: string, fullName: string, company?: string): Promise<User> {
    const res = await fetch(`${API_URL}/users/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password,
        full_name: fullName,
        company: company || null,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ msg: 'Registration failed' }));
      const detail = errorData.detail;
      throw new Error(
        errorData.msg ||
        (typeof detail === 'string' ? detail : 'Registration failed')
      );
    }

    return await res.json();
  },

  async getCurrentUser(): Promise<User> {
    return apiRequest<User>('/users/me');
  },

  async updateUserProfile(fullName?: string, company?: string): Promise<User> {
    const params = new URLSearchParams();
    if (fullName !== undefined) params.set('full_name', fullName);
    if (company !== undefined) params.set('company', company);

    return apiRequest<User>(`/users/me?${params.toString()}`, {
      method: 'PATCH',
    });
  },

  // Email Verification
  async verifyEmail(token: string): Promise<{ message: string }> {
    return apiRequest<{ message: string }>(`/users/verify-email?token=${encodeURIComponent(token)}`, {
      method: 'POST',
    });
  },

  async resendVerification(email: string): Promise<{ message: string }> {
    return apiRequest<{ message: string }>('/users/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  // Password Reset
  async requestPasswordReset(email: string): Promise<{ message: string }> {
    return apiRequest<{ message: string }>(`/users/request-password-reset?email=${encodeURIComponent(email)}`, {
      method: 'POST',
    });
  },

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    return apiRequest<{ message: string }>('/users/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, new_password: newPassword }),
    });
  },

  // Conversion
  async searchCRS(query: string): Promise<CRSResult[]> {
    if (!query) return [];
    try {
      const res = await fetch(`${API_URL}/convert/crs?q=${encodeURIComponent(query)}`);
      if (!res.ok) {
        console.error('Failed to fetch CRS', res.statusText);
        return [];
      }
      return await res.json();
    } catch (e) {
      console.error('CRS Search Error:', e);
      return [];
    }
  },

  async convertAndUpload(file: File, sourceCrs: string, targetCrs: string, xCol: string, yCol: string): Promise<JobResult> {
    const formData = new FormData();
    formData.append('file', file);
    const params = new URLSearchParams({
      source_crs: sourceCrs,
      target_crs: targetCrs,
      x_col: xCol,
      y_col: yCol,
    });

    const token = localStorage.getItem('access_token');
    const res = await fetch(`${API_URL}/convert/upload?${params.toString()}`, {
      method: 'POST',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: 'Upload failed' }));
      throw new Error(errorData.detail || 'Conversion failed');
    }

    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    // Backend returned CSV directly instead of JSON job result
    if (contentType.includes('text/csv') || contentType.includes('text/plain') || !text.trimStart().startsWith('{')) {
      const lines = text.trim().split('\n').filter(l => l.trim());
      return {
        id: -1,
        file_name: file.name,
        source_crs: sourceCrs,
        target_crs: targetCrs,
        user_id: 0,
        row_count: Math.max(0, lines.length - 1),
        status: 'COMPLETED',
        created_at: new Date().toISOString(),
        _csvText: text,
      };
    }

    return JSON.parse(text);
  },

  async getConversionHistory(skip = 0, limit = 20): Promise<JobResult[]> {
    return apiRequest<JobResult[]>(`/convert/history?skip=${skip}&limit=${limit}`);
  },

  async downloadConversion(jobId: number): Promise<Blob> {
    const token = localStorage.getItem('access_token');
    const res = await fetch(`${API_URL}/convert/${jobId}/download`, {
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: 'Download failed' }));
      throw new Error(errorData.detail || 'Download failed');
    }

    return await res.blob();
  },

  async getUsageStats(): Promise<UsageStats> {
    return apiRequest<UsageStats>('/convert/usage');
  },

  // Payment
  async getPaymentConfig(): Promise<{
    razorpay_key_id: string;
    currency: string;
    tiers: Record<string, { price: number; limit: number | string }>;
  }> {
    const res = await fetch(`${API_URL}/payment/config`);
    if (!res.ok) throw new Error('Failed to fetch payment config');
    return await res.json();
  },

  async createOrder(tier: 'basic' | 'pro' | 'premium'): Promise<{
    order_id: string;
    amount: number;
    currency: string;
    tier: string;
    razorpay_key_id: string;
  }> {
    return apiRequest('/payment/create-order', {
      method: 'POST',
      body: JSON.stringify({ tier }),
    });
  },

  async verifyPayment(
    orderId: string,
    paymentId: string,
    signature: string
  ): Promise<any> {
    return apiRequest('/payment/verify-payment', {
      method: 'POST',
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: signature,
      }),
    });
  },

  async getPaymentHistory(): Promise<any[]> {
    return apiRequest('/payment/history');
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    return apiRequest('/users/me/change-password', {
      method: 'POST',
      body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
    });
  },

  logout() {
    localStorage.removeItem('access_token');
  },
};
