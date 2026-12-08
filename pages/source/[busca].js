import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import NewsService from "@/services/NewsService";
import Link from "next/link";
import { excerptWithHighlight } from "@/utils/search";

function Excerpt({ text, term }) {
  const { before, match, after } = excerptWithHighlight(text, term);
  return (
    <p>
      {before}
      {match && <strong>{match}</strong>}
      {after}
    </p>
  );
}

const newsServices = new NewsService();

export default function Source() {
  const router = useRouter();

  const [listNews, setListNews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!router.query.busca) {
          return;
        }

        const response = await newsServices.source(router.query.busca);

        if (Array.isArray(response.data.resultados)) {
          const formatedNews = response.data.resultados.map((formatedData) => ({
            id: formatedData._id,
            categoria: formatedData.categoria,
            categoriaId: formatedData.categoriaId,
            titulo: formatedData.titulo,
            materia: formatedData.materia,
            url: formatedData.url,
          }));
          setListNews(formatedNews);
        } else {
          setListNews([]);
        }
      } catch {
        setListNews([]);
      }
    };

    fetchData();
  }, [router.query.busca]);

  return (
    <div className="container-principal">
      <Header />
      <div className="container-news">
        <h2>Resultado da pesquisa da palavra: {router.query.busca}</h2>
        <div className="container-result">
          {listNews.length === 0 && <p>Nenhuma notícia encontrada.</p>}
          {listNews.map((item, index) => (
            <div className="source-result" key={item.id}>
              <Link href={`/article/${item.id}`}>
                <h3>{item.titulo}</h3>
                <Excerpt text={item.materia} term={router.query.busca} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
