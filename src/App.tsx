import { useState } from "react";
import MaterialGrid from "./components/MaterialGrid";
import MaterialModal from "./components/MaterialModal";
import { useMaterials } from "./hooks/useMaterials";
import type { Material } from "./types/materials";
import { materialSchema } from "./schemas/materialSchema";

function App() {
  const { materials, loading, error } = useMaterials();
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null,
  );
  const [modalMode, setModalMode] = useState<"view" | "edit" | "create" | null>(
    null,
  );
  console.log(
    materialSchema.safeParse({
      name: "Apple",
      description: "Recovers a small amount of health",
      image: "https://example.com/apple.png",
      cooking_effect: "Recovers a small amount of health",
      id_num: 1,
      common_locations: ["Forest", "Village"],
      hearts_recovered: 2,
    }),
  );
  console.log(
    materialSchema.safeParse({
      name: "A",
      description: "short",
      image: "not-url",
      locations: [],
      heartsRecovered: -3,
    }),
  );
  return (
    <div>
      <h1>Zelda BOTW Materials</h1>
      <button
        className="btn btn-primary mb-3"
        onClick={() => {
          setSelectedMaterial(null);
          setModalMode("create");
        }}
      >
        Nou material
      </button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <MaterialGrid
        materials={materials}
        onSelect={(material) => {
          setSelectedMaterial(material);
          setModalMode("view");
        }}
      />
      {selectedMaterial && (
        <MaterialModal
          material={selectedMaterial}
          mode={modalMode}
          onClose={() => setSelectedMaterial(null)}
          onRequestEdit={() => setModalMode("edit")}
        />
      )}
    </div>
  );
}

export default App;
