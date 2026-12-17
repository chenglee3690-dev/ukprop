import { PRODUCTS } from "../data/catalog";
import { DenominationKey, Product } from "../types";
import { ThreeBanknoteStudio } from "../components/ThreeBanknoteStudio";
import { AiPropLab } from "../components/AiPropLab";

interface StudioPageProps {
  onAddToCart: (product: Product, qty?: number) => void;
}

export function StudioPage({ onAddToCart }: StudioPageProps) {
  function handleAddDenomination(denom: DenominationKey) {
    const mapId: Record<DenominationKey, string> = {
      "10": "prop-10-stack",
      "20": "prop-20-stack",
      "50": "prop-50-stack",
    };
    const found = PRODUCTS.find((p) => p.id === mapId[denom]);
    if (found) {
      onAddToCart(found, 1);
    }
  }

  return (
    <div className="space-y-12 pb-16">
      {/* Full-width Interactive 3D Banknote Stack & Scale Inspector */}
      <ThreeBanknoteStudio
        initialDenomination="50"
        fullViewport={true}
        onAddDenominationToCart={handleAddDenomination}
      />

      {/* Below-the-fold AI Art Department Tools */}
      <section className="max-w-7xl mx-auto px-6">
        <AiPropLab />
      </section>
    </div>
  );
}
