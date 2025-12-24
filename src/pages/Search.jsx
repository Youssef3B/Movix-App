import NavBar from "../components/NavBar";
import styles from "./MoviesPage.module.css";
import { Link } from "react-router-dom";
import { useSearch } from "../contexts/SearchContext";
import Query from "../components/Query";
import Footer from "../components/Footer";

function TvPage() {
  const { multi, search } = useSearch();

  return (
    <main>
      <NavBar />
      <div className={styles.title}>
        <h2>Search results of {search}</h2>
      </div>
      <div className={styles.grid}>
        {multi.map((movie) =>
          movie.media_type === "movie" ? (
            <Link key={movie.id} to={`/details/${movie.id}`}>
              <Query key={movie.id} movie={movie} />
            </Link>
          ) : (
            <Link key={movie.id} to={`/detailsTv/${movie.id}`}>
              <Query key={movie.id} movie={movie} />
            </Link>
          )
        )}
      </div>
      <Footer />
    </main>
  );
}

export default TvPage;
