import { useState, useEffect } from "react";
import "./ProductList.css";

const useFetch = (url, options) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(url, { ...options, signal: controller.signal });
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const json = await res.json();
        setData(json);
        setError(null);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
};

const ProductList = () => {
  const {
    data: posts,
    loading,
    error,
  } = useFetch("https://jsonplaceholder.typicode.com/posts?_limit=10");

  if (loading) return <div className="loading-state">Loading posts...</div>;
  if (error) return <div className="error-state">Error: {error.message}</div>;

  return (
    <ul className="product-list">
      {posts &&
        posts.map((post) => (
          <li key={post.id} className="product-item">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </li>
        ))}
    </ul>
  );
};

export default ProductList;
