export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card w-96 bg-base-100 shadow-xl hover:scale-105 transition-transform duration-300">
        <div className="card-body text-center">
          <h2 className="card-title text-primary">Selamat datang 🏠</h2>
          <p>Ini halaman utama dengan styling DaisyUI</p>
          <p className="font-semibold text-secondary">Afrizal Raditya Fasya</p>
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary">Mulai</button>
            <button className="btn btn-outline">Tentang Saya</button>
          </div>
        </div>
      </div>
    </div>
  );
}
