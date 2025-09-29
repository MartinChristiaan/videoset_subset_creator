// API client for the Flask backend

const API_BASE_URL = 'http://localhost:5000/api';

export interface VideosetData {
  [setName: string]: string[];
}

export interface SubsetData {
  [subsetName: string]: {
    [setName: string]: string[];
  };
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

class ApiClient {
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
        return { error: data.error || `HTTP ${response.status}` };
      }

      return { data };
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // Videosets API
  async getVideosets(): Promise<ApiResponse<{ videosets: VideosetData }>> {
    return this.request<{ videosets: VideosetData }>('/videosets');
  }

  // Subsets API
  async getSubsets(): Promise<ApiResponse<{ subsets: SubsetData }>> {
    return this.request<{ subsets: SubsetData }>('/subsets');
  }

  async createSubset(
    name: string,
    cameras: { [setName: string]: string[] } = {}
  ): Promise<ApiResponse<{ message: string; subset: SubsetData }>> {
    return this.request('/subsets', {
      method: 'POST',
      body: JSON.stringify({ name, cameras }),
    });
  }

  async updateSubset(
    subsetName: string,
    cameras: { [setName: string]: string[] }
  ): Promise<ApiResponse<{ message: string; subset: SubsetData }>> {
    return this.request(`/subsets/${encodeURIComponent(subsetName)}`, {
      method: 'PUT',
      body: JSON.stringify({ cameras }),
    });
  }

  async deleteSubset(
    subsetName: string
  ): Promise<ApiResponse<{ message: string }>> {
    return this.request(`/subsets/${encodeURIComponent(subsetName)}`, {
      method: 'DELETE',
    });
  }

  async renameSubset(
    oldName: string,
    newName: string
  ): Promise<ApiResponse<{ message: string; subset: SubsetData }>> {
    return this.request(`/subsets/${encodeURIComponent(oldName)}/rename`, {
      method: 'PUT',
      body: JSON.stringify({ new_name: newName }),
    });
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; vset_utils_available: boolean }>> {
    return this.request<{ status: string; vset_utils_available: boolean }>('/health');
  }
}

// Create a singleton instance
export const apiClient = new ApiClient();

// Utility functions for easier use
export const api = {
  // Videosets
  getVideosets: () => apiClient.getVideosets(),

  // Subsets
  getSubsets: () => apiClient.getSubsets(),
  createSubset: (name: string, cameras: { [setName: string]: string[] } = {}) =>
    apiClient.createSubset(name, cameras),
  updateSubset: (subsetName: string, cameras: { [setName: string]: string[] }) =>
    apiClient.updateSubset(subsetName, cameras),
  deleteSubset: (subsetName: string) => apiClient.deleteSubset(subsetName),
  renameSubset: (oldName: string, newName: string) =>
    apiClient.renameSubset(oldName, newName),

  // Health
  healthCheck: () => apiClient.healthCheck(),
};

export default api;
