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
