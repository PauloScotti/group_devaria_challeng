import HttpService from "./HttpService";

export default class NewsService extends HttpService {
  async registerNews(dados) {
    return this.post("/noticia", dados);
  }

  async registerCategory(dados) {
    return this.post("/categoria", dados);
  }

  async getNews() {
    return this.get(`/listarnoticias`);
  }

  async source(dados) {
    return this.get(`/pesquisa?filtro=${encodeURIComponent(dados)}`);
  }

  async getNewsById(id) {
    return this.get(`/listarnoticias?id=${encodeURIComponent(id)}`);
  }

  async getCategory() {
    return this.get(`/listarcategorias`);
  }

  async getNewsByCategory(id) {
    return this.get(`/listarnoticiasporcategoria?id=${encodeURIComponent(id)}`);
  }

  async updatetNewsById(id, dados) {
    return this.put(`/noticia?noticiaId=${encodeURIComponent(id)}`, dados);
  }

  async updatetCategory(id, dados) {
    return this.put(`/categoria?id=${encodeURIComponent(id)}`, dados);
  }

  async deleteNews(id) {
    return this.delete(`/noticia?noticiaId=${encodeURIComponent(id)}`);
  }

  async deleteCategory(id) {
    return this.delete(`/categoria?id=${encodeURIComponent(id)}`);
  }
}
