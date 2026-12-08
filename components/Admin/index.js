import NewsService from "@/services/NewsService";
import { useEffect, useState } from "react";
import RegisterNews from "./registerNews";
import Table from "react-bootstrap/Table";
import UpdateNews from "./updateNews";
import DeleteNews from "./deleteNews";

const newsService = new NewsService();

export default function Admin() {
  const [listNews, setListNews] = useState([]);

  const [titleFilter, setTitleFilter] = useState("");

  const fetchData = async () => {
    try {
      const { data } = await newsService.getNews();
      const formatedNews = data.map((formatedData) => ({
        id: formatedData._id,
        categoria: formatedData.categoria,
        categoriaId: formatedData.categoriaId,
        titulo: formatedData.titulo,
        materia: formatedData.materia,
        url: formatedData.url,
      }));
      setListNews(formatedNews);
    } catch {
      alert("Não foi possível carregar as notícias.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Função para ser chamada após criar ou deletar uma notícia.
  const updateNewsList = () => {
    fetchData(); // Chama a função novamente para atualizar a lista de notícias.
  };

  return (
    <>
      <div className="container-admin">
        <RegisterNews updateNewsList={updateNewsList} />
      </div>
      <div className="container-news admin">
        <Table
          bordered
          hover
          className="vertical-align-middle-desktop"
          id="lista"
        >
          <thead>
            <tr>
              {" "}
              <th>Ações</th>
              <th>
                Título{" "}
                <input
                  size="8"
                  id="filtro-nome"
                  className="sourceOnNewsTable"
                  value={titleFilter}
                  onChange={(e) => setTitleFilter(e.target.value)}
                  placeholder="Busca por títulos"
                />
              </th>
              <th>Categoria</th>
              <th>Matéria</th>
            </tr>
          </thead>
          {listNews
            .filter((news) =>
              news.titulo?.toLowerCase().includes(titleFilter.trim().toLowerCase())
            )
            .map((news) => {
            return (
              <tbody key={news.id}>
                <tr>
                  <td className="action">
                    <UpdateNews
                      newsData={{
                        id: news.id,
                        titulo: news.titulo,
                        categoria: news.categoria,
                        categoriaId: news.categoriaId,
                        materia: news.materia,
                        url: news.url,
                      }}
                      updateNewsList={updateNewsList}
                    />
                    <DeleteNews
                      noticiaId={news.id}
                      updateNewsList={updateNewsList}
                    />
                  </td>
                  <td>{news.titulo}</td>
                  <td>{news.categoria}</td>
                  <td className="text-news-with-limit">{news.materia}</td>
                </tr>
              </tbody>
            );
          })}
        </Table>
      </div>
    </>
  );
}
