import { useState } from "react";
import MaterialGrid from "./components/MaterialGrid";
import MaterialModal from "./components/MaterialModal";
import { useMaterials } from "./hooks/useMaterials";
import type { Material } from "./types/materials";
import { type MaterialFormData } from "./schemas/materialSchema";

function App() {
  const {
    materials,
    addMaterial,
    editMaterialById,
    removeMaterial,
    loading,
    error,
  } = useMaterials();
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null,
  );
  const [modalMode, setModalMode] = useState<"view" | "edit" | "create" | null>(
    null,
  );
  const closeModal = () => {
    setSelectedMaterial(null);
    setModalMode(null);
  };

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

      {modalMode && (
        <MaterialModal
          material={selectedMaterial}
          mode={modalMode}
          onClose={closeModal}
          onRequestEdit={() => setModalMode("edit")}
          onCreate={async (data: MaterialFormData) => {
            try {
              await addMaterial(data);
              closeModal(); // aquí es tanca
            } catch (e) {
              console.log("CREATE Error: " + e); //no tanquem, deixem el modal obert i mostrem error
            }
          }}
          onUpdate={async (id: string, data: MaterialFormData) => {
            try {
              await editMaterialById(id, data);
              closeModal();
            } catch (e) {
              console.log("UPDATE Error: " + e);
            }
          }}
          onDelete={async (id: string) => {
            try {
              await removeMaterial(id);
              closeModal();
            } catch (e) {
              console.log("DELETE Error: " + e);
            }
          }}
        />
      )}
    </div>
  );
}

export default App;
