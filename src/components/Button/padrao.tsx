
export const BotaoPadrao = () => {
  return (
    <section className="w-full px-4">
      <div className="mt-16 flex justify-center">
        <button
          type="button"
          onClick={() =>
            window.open(
              "https://pay.kiwify.com.br/ZzSIGgV",
              "_blank"
            )
          }
          className="group relative flex w-full max-w-md items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-violet-600 via-yellow-600 to-fuchsia-600 px-5 py-5 sm:px-8 text-center font-semibold text-white shadow-lg shadow-violet-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-600/40 cursor-pointer"
        >
          {/* Brilho sutil */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          {/* Texto centralizado */}
          <span className="relative text-base sm:text-lg font-bold leading-snug">
            Quero comprar o curso
          </span>

          {/* Seta */}
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/25">
            →
          </span>
        </button>
      </div>
    </section>
  );
};
