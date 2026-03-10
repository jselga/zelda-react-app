import { useState } from "react";
import MaterialGrid from "./components/MaterialGrid";
import MaterialModal from "./components/MaterialModal";
import { useMaterials } from "./hooks/useMaterials";
import type { Material } from "./types/materials";
import { type MaterialFormData } from "./schemas/materialSchema";
import "./styles/theme.css";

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
     <div className="app-shell min-vh-100 py-4">
      <div className="container">
        <header className="app-header mb-4">
          <div>
            <p className="app-kicker mb-1">Sheika Stone</p>
            <h1 className="app-title mb-0 hylia-text text-gold">Materials</h1>
          </div>
      <button
        className="btn btn-secondary mb-3 hylia-text text-gold"
        onClick={() => {
          setSelectedMaterial(null);
          setModalMode("create");
        }}
      >
       Crear material
      </button>
      </header>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <MaterialGrid
        materials={materials}
        onSelect={(material) => {
          setSelectedMaterial(material);
          setModalMode("view");
        }}
      />
</div>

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
