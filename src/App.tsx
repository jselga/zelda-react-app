import { MaterialList } from "./components/MaterialList";
import { useMaterials } from "./hooks/useMaterials"

function App() {
    const {materials,loading,error} = useMaterials();
 return(<div>
    <h1>Zelda BOTW Materials</h1>
    {loading && <p>Loading...</p>}
    {error && <p style={{color:"red"}}>{error}</p>}
<MaterialList materials={materials} />
 </div>)
}

export default App
