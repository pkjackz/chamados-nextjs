export default function Home() {
  return (
    <div className="w-screen min-h-screen bg-zinc-300">
      <div className="flex flex-col gap-4 h-screen w-full max-w-7xl mx-auto p-4">
        <div className="w-1/2 h-1/2 bg-zinc-200 m-auto rounded-xl shadow-2xl flex flex-col items-center justify-center gap-4">
          <input
            type="text"
            className="w-1/2 h-12 bg-zinc-50 p-4 rounded text-zinc-500 shadow-xl"
            placeholder="Amor em pedaços..."
          />
          <input
            type="text"
            className="w-1/2 h-12 bg-zinc-400 p-4 rounded shadow-xl"
            placeholder="UN"
          />
          <input
            type="text"
            className="w-1/2 h-12 bg-zinc-50 p-4 rounded text-zinc-500 shadow-xl"
            placeholder="7,09"
          />

          <input
            type="text"
            className="w-1/2 h-12 bg-zinc-400 p-4 rounded shadow-xl"
            placeholder="CONFEITARIA"
          />

          <input
            type="text"
            className="w-1/2 h-12 bg-zinc-400 p-4 rounded shadow-xl"
            placeholder="Sub Categoria"
          />

          <button className="w-1/2 h-12 bg-blue-600 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200">
            Enviar Pedido
          </button>
        </div>
        <div className="w-1/2 h-1/2 bg-zinc-50 m-auto rounded-xl shadow-2xl">
          <h1 className="text-center text-2xl font-bold text-zinc-500 mt-4">
            Dia de Produção
          </h1>
          <div className="flex flex-col items-center justify-center gap-4 mt-8">
            <button className="w-1/2 h-12 bg-green-300 text-white rounded-md shadow-xl hover:bg-green-700 transition duration-200 border-2 border-green-500">
              Todos os dias
            </button>
            <div className="flex gap-x-2 mt-2 w-1/2">
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Segunda
              </button>
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Terça
              </button>
            </div>

            <div className="flex gap-x-2 mt-2 w-1/2">
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Quarta
              </button>
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Quinta
              </button>
            </div>

            <div className="flex gap-x-2 mt-2 w-1/2">
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Sexta
              </button>
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Sábado
              </button>
            </div>

            <div className="flex gap-x-2 mt-2 w-1/2">
              <button className="w-1/2 h-12 bg-blue-300 text-white rounded-md shadow-xl hover:bg-blue-700 transition duration-200 border-2 border-blue-500">
                {" "}
                Domingo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
