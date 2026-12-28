
import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft, Search } from "lucide-react";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] bg-gray-50 flex items-center justify-center px-5">
      <div className="text-center max-w-xl">

        <div className="text-[120px] md:text-[180px] font-black text-gray-200 leading-none">
          404
        </div>

        <div className="relative -mt-10">
          <div className="bg-orange-100 text-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
            <Search size={32} />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-black mt-7">
          Page Not Found<span className="text-orange-500">.</span>
        </h1>

        <p className="text-gray-500 mt-4 leading-7">
          Sorry! The page you're looking for doesn't exist
          or may have been moved.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 bg-black text-white px-7 py-4 rounded-xl font-bold hover:bg-orange-500 transition"
          >
            <Home size={19} />
            Back to Home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 border border-gray-300 px-7 py-4 rounded-xl font-bold hover:bg-white transition"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>
        </div>

      </div>
    </div>
  );
}

export default NotFound;
