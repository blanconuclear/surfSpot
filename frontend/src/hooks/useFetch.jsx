import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return; // Previene el error cuando la URL es null

    fetch(url, {
      credentials: "include", // ¡MUY IMPORTANTE!
    })
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar:", err);
        setLoading(false);
      });
  }, [url]);

  return { data, loading };
};

export default useFetch;
