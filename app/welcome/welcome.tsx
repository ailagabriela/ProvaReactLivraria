import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="flex pt-20 pb-40">
      
      <div className="h-screen w-screen bg-blue-900 items-center">
          <h1 className="text-white text-2x1 font-bold mb-10 ">
            StudyHub
          </h1>
        <button className="text-white bg-blue-600">Painel</button>
        <div className="text-white">Matérias</div>
        <div className="text-white">Tarefas</div>
        <div className="text-white">Desempenho</div>
        <footer className="text-white "> React + Tailwind</footer>
      </div>
    
      <div className="relative size-32">
        <h1 className="text-black text-2x1 font-bold">
        Painel do Aluno
        </h1>
        <h1 className="text-black text-2x1 font-bold">
        Acompanhe suas tarefas, matérias e progresso da semana.
        </h1>
      </div>

      
      <div className="flex gap-4">
        <button className="text-white bg-blue-500">
          Nova Tarefa
        </button>
      </div>

      <div className="relative size-32 ...">
        <div className="absolute right-0 bottom-0 size-16">Progresso semana</div>
      </div>

    </main>
  );
}

