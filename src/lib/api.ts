const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export type LoginCredentials = {
  email: string;
  password: string;
};

/*{
    "message": "Success",
    "data": {
        "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ0ZXN0QHRlc3QuY29tIiwiZW5yb2xsbWVudCI6IjEyMzQ1Njc4OTAiLCJpYXQiOjE3NjQwOTMxNDd9.71cz4JcPjKvbSatV0wU0csf2WDMw3Rj1zIpUJs8FziM",
        "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ0ZXN0QHRlc3QuY29tIiwiZW5yb2xsbWVudCI6IjEyMzQ1Njc4OTAiLCJpYXQiOjE3NjQwOTMxNDcsImV4cCI6MTc2NDY5Nzk0N30.17ihChOLh-9hUsM4KEy6SPOkQ-URTf0OPUryBhemUSQ",
        "user": {
            "_id": "1",
            "name": "Test User",
            "email": "test@test.com",
            "enrollment": "1234567890",
            "access": {
                "isAdmin": true,
                "tenantId": "1",
                "stores": []
            },
            "_external": {}
        }
    }
}*/
export type LoginResponse = {
  message: string;
  refreshToken?: string;
  accessToken?: string;
  user?: {
    _id: string;
    email: string;
    name: string;
    enrollment: string;
    access: {
      isAdmin: boolean;
      tenantId: string;
      stores: string[];
    };
    _external: Record<string, unknown>;
  };
  // Add other fields based on your API response
};

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ message: 'Login failed' }));
      throw new Error(error.message || 'Login failed');
    }
    const result = await response.json();
    console.log('API Response:', result); // Debug log
    return result.data;
  },
};
