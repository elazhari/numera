import { Calculator } from "@/components/calculator/Calculator";
import { History } from "@/components/calculator/History";
import { Scientific } from "@/components/calculator/Scientific";
import { Converter } from "@/components/converter/Converter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 md:p-8">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          NUMERA
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Calculatrice scientifique &amp; Convertisseur universel
        </p>
      </header>

      {/* Layout 2 colonnes */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* Colonne gauche : Calculatrice */}
        <div className="space-y-4">
          <Scientific />
          <Calculator />
          <History />
        </div>

        {/* Colonne droite : Convertisseur */}
        <div className="lg:sticky lg:top-8">
          <Converter />
        </div>
      </div>
    </div>
  );
}
