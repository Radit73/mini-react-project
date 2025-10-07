export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="card w-full sm:w-96 bg-base-100 shadow-xl hover:scale-105 transition-transform duration-300">
        <div className="card-body flex flex-col justify-center items-center text-center">
          <h2 className="card-title text-primary text-2xl sm:text-3xl">
            Selamat Datang 🏠
          </h2>
          <p className="text-sm sm:text-base mt-2">
            Ini halaman utama
          </p>
          <p className="font-semibold text-secondary mt-2">
            Afrizal Raditya Fasya
          </p>
        </div>
      </div>
    </div>
  );
}
