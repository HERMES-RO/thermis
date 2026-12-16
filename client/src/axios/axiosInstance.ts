import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

export const app_axios_interface = axios.create({
  baseURL: "/api",
  timeout: 5000,
  headers: { "X-Custom-header": "1.0.1" },
});

app_axios_interface.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    const get_access_token = await cookieStore.get("access_token");
    const token = get_access_token?.value;

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError): Promise<AxiosError> => {
    return Promise.reject(error);
  },
);

let refreshPromises:Promise<void> | null = null;

const refresh_access_token =async () =>{
  const res = await axios.post("/api/auth/refresh");
  await cookieStore.set("access_token",res.data.jwt)
};

app_axios_interface.interceptors.response.use(
  
)