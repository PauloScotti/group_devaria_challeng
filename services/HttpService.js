import axios from "axios";
import { ActionMensages } from "../helpers/ActionMessages";
import { endSession, hasSession } from "../utils/session";

export default class HttpService {
  constructor() {
    this.axios = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL + "/api",
    });

    this.quantidadeRequisicoes = 0;
    this.axios.interceptors.request.use((config) => {
      this.quantidadeRequisicoes++;
      if (this.quantidadeRequisicoes === 1) {
        ActionMensages.show();
      }

      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = "Bearer " + token;
      }

      return config;
    });

    const onFinish = () => {
      this.quantidadeRequisicoes--;
      if (this.quantidadeRequisicoes === 0) {
        ActionMensages.hide();
      }
    };

    this.axios.interceptors.response.use(
      (response) => {
        onFinish();
        return response;
      },
      (error) => {
        // Sem isto, uma requisição com erro deixava a mensagem de ação presa.
        onFinish();

        // Token expirado ou inválido: encerra a sessão e volta para o login.
        if (error?.response?.status === 401 && hasSession()) {
          endSession();
          window.location.href = "/admin";
        }
        return Promise.reject(error);
      }
    );
  }

  post(url, data) {
    return this.axios.post(url, data);
  }

  get(url) {
    return this.axios.get(url);
  }

  put(url, data) {
    return this.axios.put(url, data);
  }

  delete(url) {
    return this.axios.delete(url);
  }
}
