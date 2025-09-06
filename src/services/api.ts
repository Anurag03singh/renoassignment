const API_BASE_URL = 'http://localhost:5000/api';

export interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Get all schools
  async getAllSchools(): Promise<ApiResponse<School[]>> {
    return this.request<School[]>('/schools');
  }

  // Get school by ID
  async getSchoolById(id: number): Promise<ApiResponse<School>> {
    return this.request<School>(`/schools/${id}`);
  }

  // Create new school with image upload
  async createSchool(schoolData: Omit<School, 'id'>, imageFile?: File): Promise<ApiResponse<School>> {
    const formData = new FormData();
    
    // Add school data to form
    Object.entries(schoolData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    // Add image file if provided
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/schools`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('Create school failed:', error);
      throw error;
    }
  }

  // Update school
  async updateSchool(id: number, schoolData: Partial<School>, imageFile?: File): Promise<ApiResponse<School>> {
    const formData = new FormData();
    
    // Add school data to form
    Object.entries(schoolData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    // Add image file if provided
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/schools/${id}`, {
        method: 'PUT',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('Update school failed:', error);
      throw error;
    }
  }

  // Delete school
  async deleteSchool(id: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/schools/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<any>> {
    return this.request<any>('/health');
  }
}

export const apiService = new ApiService();