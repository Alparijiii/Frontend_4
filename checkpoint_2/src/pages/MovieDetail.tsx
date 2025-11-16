import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/services/api";

export type MovieDetailType = {
  id: number;
  title: string;
  year: string;
  runtime: string;
  poster?: string | null;
};

export default function MoviesDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<MovieDetailType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/movies/${id}`);
        setMovie(res.data);
      } catch (error) {
        console.error("Gagal memuat detail film", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) {
    return <p className="text-center text-gray-600 dark:text-gray-300 mt-10">Loading...</p>;
  }

  if (!movie) {
    return <p className="text-center text-red-500 mt-10">Film tidak ditemukan.</p>;
  }

  return (
    <div className="container mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-900"
      >
        ⬅ Kembali
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 flex flex-col md:flex-row gap-6">
        {/* Poster */}
        <div className="flex-shrink-0 w-full md:w-1/3">
          {movie.poster ? (
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full rounded-xl shadow-lg"
            />
          ) : (
            <div className="w-full h-64 bg-gray-300 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300">
              No Image
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="flex flex-col justify-between w-full md:w-2/3">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {movie.title}
            </h1>

            <p className="text-lg text-gray-700 dark:text-gray-300 mb-3">
              <span className="font-semibold">Tahun:</span> {movie.year}
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              <span className="font-semibold">Durasi:</span> {movie.runtime}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
