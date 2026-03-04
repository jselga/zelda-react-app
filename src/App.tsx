import { useMaterials } from "./hooks/useMaterials"

function App() {
    const {materials} = useMaterials();
 return(<div>
    {materials.map(m => <div key={m._id}>{m.name}</div>)}
 </div>)
}

export default App
