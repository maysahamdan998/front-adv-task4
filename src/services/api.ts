const BASE_URL = "https://dashboard-i552.onrender.com/api"; 

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("token");
  
  const headers: HeadersInit = {
    "Accept": "application/json", 
    ...(token ? { "Authorization": `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Error: ${response.status}`);
  }

  return response.json();
}

export const apiService = {
  login: async (data: any) => {
    return request<any>("/login", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json"
      }
    });
  },

  register: async (data: any) => {
    const isFormData = data instanceof FormData;
    return request<any>("/register", {
      method: "POST",
      body: isFormData ? data : JSON.stringify(data),
      headers: isFormData ? {} : { "Content-Type": "application/json" }
    });
  },


  getProducts: async (page: number = 1, search: string = "") => {
    return request<any>(`/items?page=${page}&per_page=8&search=${search}`);
  },

  getProductById: async (id: string | number) => {
    return request<any>(`/items/${id}`); 
  },

  addProduct: async (formData: FormData) => {
    return request<any>("/items", {
      method: "POST",
      body: formData
    });
  },

 updateProduct: async (id: string | number, formData: FormData) => {
    formData.append("_method", "PUT");
    return request<any>(`/items/${id}`, {
      method: "POST", 
      body: formData
    });
  },

  deleteProduct: async (id: string | number) => {
    return request<any>(`/items/${id}`, {
      method: "DELETE"
    });
  }
};