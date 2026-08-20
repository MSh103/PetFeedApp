import Header from "./components/Header";
import PetButton from "./components/PetButton";
import PetGrid from "./components/PetGrid";

function App()
{      
        return(
        <div className="min-h-dvh bg-background">
                <Header/>
                <PetGrid>
                        <PetButton name="Bella" fed={false}/>
                        <PetButton name="Oreo" fed={true}/>
                </PetGrid>
        </div>
        );
}

export default App;