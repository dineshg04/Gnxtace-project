import { useEffect, useRef, useState } from "react";
import { DeleteMovie, GetMovie } from "../../services/Index";
import ViewMovie from "./ViewMovie";
import EditMovie from "./EditMovie";
import AddMovie from "./AddMovie";
import Common from "../../common/common";
import MovieCard from "../../components/MovieCard";
import { selectMovie } from "../../features/movie/moviesSlice";
import { useSelector } from "react-redux";
import SearchBar from "../../components/SearchBar";
import "./Movie.css";

const Movies = ({ viewState, editState, addState }) => {
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [targetMovie, setTargetMovie] = useState(null);

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 16;


  const { movies = [] } = useSelector(selectMovie);

  const { TokenRefreshedModal, fetchMovies, updateMovies, showToast } =
    Common();

  const userRole = localStorage.getItem("userRole") || "guest";

  useEffect(() => {
    if (!movies.length) fetchMovies({ setLoading });


  }, []); 

  const filteredMovies = movies;

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      const res = await DeleteMovie(id);
      if (res.status == "success") {
        const list = movies.filter((d) => d.id !== id);
        updateMovies(list);
        showToast({
          message: res.message || "updated successfully",
          type: "success",
        });
      }
    } catch (err) {
      console.error(err);
      showToast({
        message: err?.response?.data?.message || "Something went wrong",
        type: "error",
      });
      if (err?.response?.data?.message == "Token refreshed") {
        TokenRefreshedModal();
      }
      console.log(err?.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
  const handleSearch = async () => {
    setFilter({ name: searchText });

    try {
      const delay = Math.random() * 1000 + 500;
      await new Promise((resolve) => setTimeout(resolve, delay));
      const res = await GetMovie({
        name: searchText,
        page,
        limit,
      });

      const list =
        res?.data?.map((item) => ({
          ...item,
          key: item.id,
        })) || [];
   
      updateMovies(list);
      setTotal(Number(res.total));
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    handleSearch();
  }, [searchText,page]);
   
  const totalPages = Math.ceil(total / limit);
  return (
    <div>
      <SearchBar
        searchText={searchText}
        setSearchText={(text) => {
            setSearchText(text);
            setPage(1);
          }}
        handleSearch={handleSearch}
        path={"/movies/add"}
      />
      {viewState && <ViewMovie />}
      {editState && <EditMovie />}
      {addState && <AddMovie />}
      {loading ? (
        <div className="loading-text">Loading...</div>
      ) : filteredMovies.length > 0 ? (
        <div className="card-container">
          {filteredMovies.map((movie) => (
            <div key={movie.id} style={{ position: "relative" }}>
              <MovieCard
                data={movie}
                setShowConfirm={setShowConfirm}
                setTargetMovie={setTargetMovie}
              />
              {userRole !== "admin" && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "40px",
                    height: "40px",
                    zIndex: 10,
                    background: "white",
                    opacity: 0.8,
                  }}
                ></div>
              )}
            </div>
          ))}

          {showConfirm && targetMovie && (
            <div className="modal-overlay">
              <div className="modal-box">
                <p>
                  Are you sure you want to delete{" "}
                  <strong>{targetMovie.name}</strong>?
                </p>
                <div
                  style={{
                    marginTop: "12px",
                    display: "flex",
                    gap: "12px",
                    justifyContent: "center",
                  }}
                >
                  <button
                    onClick={() => {
                      handleDelete(targetMovie.id);
                      setShowConfirm(false);
                      setTargetMovie(null);
                    }}
                    className="confirm-btn"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => {
                      setShowConfirm(false);
                      setTargetMovie(null);
                    }}
                    className="cancel-btn"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="no-data">No data available</div>
      )}

      <div
      style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <button 
      style={{
        width:"80px",
          background : "#28a745",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          borderRadius : "4px",
          
      }}
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        style={{
          width:"80px",
          background : "#28a745",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          borderRadius : "4px",
          
      }}
        disabled={page >= totalPages}
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
    </div>
  );
};

export default Movies;
