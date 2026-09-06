import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use(
  (config) => {

    const user =
      localStorage.getItem("user") ||
      sessionStorage.getItem("user");

    if (user) {

      const userData = JSON.parse(user);

      if (userData.is_staff) {
        config.headers.Role = "ADMIN";
      } else {
        config.headers.Role = "USER";
      }

    }

    return config;
  },

  (error) => Promise.reject(error)
);

api.interceptors.response.use(

  (response) => response,

  (error) => {

    if (error.response?.status === 401) {

      localStorage.clear();
      sessionStorage.clear();

      window.location.href = "/";
    }

    return Promise.reject(error);

  }

);

export default api;