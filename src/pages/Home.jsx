import DesignerSection from "../components/DesignerSection";
import { SECTIONS_DATA } from "../utils/data";


const Home = () => {
return (
<main className="pt-24 min-h-screen">
{SECTIONS_DATA.map((section, index) => (
<DesignerSection
key={index}
name={section.name}
effect={section.effect}
images={section.images}
/>
))}
</main>
);
};


export default Home;