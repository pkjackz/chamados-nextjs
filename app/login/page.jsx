import Image from "next/image";

export default function Home() {
  return (
    <div className="relative w-screen min-h-screen overflow-hidden">
      <Image
        src="/bg2.webp"
        alt="Background"
        fill
        className="object-cover blur-sm brightness-76"
        priority
      />

      <div className="relative z-10 flex flex-col gap-4 h-screen w-full max-w-7xl mx-auto p-4">
        <div className="w-1/2 h-full bg-white/80 backdrop-blur-xl m-auto rounded-xl flex flex-col items-center justify-center gap-4">
          <Image
            src="/bg.jpg"
            alt="Background"
            fill
            className="object-cover blur-xl brightness-76 -z-10"
            priority
          />
          <input
            type="text"
            className="w-1/2 h-12 bg-zinc-50 p-4 rounded text-zinc-500 shadow-xl"
            placeholder="Usuário"
          />

          <input
            type="password"
            className="w-1/2 h-12 bg-zinc-200 p-4 rounded shadow-xl"
            placeholder="Senha"
          />

          <button className="w-1/2 h-12 bg-blue-600 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200">
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}
