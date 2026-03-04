import { useState } from "react";
import MaterialGrid from "./components/MaterialGrid";
import MaterialModal from "./components/MaterialModal";
// import { MaterialList } from "./components/MaterialList";
import { useMaterials } from "./hooks/useMaterials";
import type { Material } from "./types/materials";

function App() {
  const { materials, loading, error } = useMaterials();
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  return (
    <div>
      <h1>Zelda BOTW Materials</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {/* <MaterialList materials={materials} /> */}
      <MaterialGrid materials={materials} onSelect={setSelectedMaterial}/>
      {selectedMaterial && (
        <MaterialModal material={selectedMaterial} onClose={()=>setSelectedMaterial(null)}/>)}
    </div>
  );
}

export default App;
