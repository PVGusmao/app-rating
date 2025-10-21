import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API,
});

api.interceptors.request.use(
  async (request) => {
    const token = localStorage.getItem("token");
    request.headers["Authorization"] = `Bearer ${token}`;

    if (!request.headers["Content-Type"]) {
      request.headers["Content-Type"] = "application/json";
    }

    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  function (response) {
    return response;
  },
  // async (error) => {
  //   const status = error?.response?.status || 0;
  //   if (status === 401) {
  //     await signOut({
  //       redirect: false,
  //     });
  //     location.href = "/login";
  //     return Promise.reject(error);
  //   } else {
  //     return Promise.reject(error);
  //   }
  // }
);

export default api;
