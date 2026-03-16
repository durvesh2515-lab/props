import Navbar from "./Navbar";
import Hero from "./Hero";
import Section from "./Section";
import ImageSection from "./ImageSection";
import Footer from "./Footer";
import Services from "./Services";

function App() {
  return (
    <>
      <Navbar />

      <Hero
        title="Welcome to My Website"
        text="Simple Responsive React Website Using Props"
        bg="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
      />

      <Section
        title="About Us"
        text="We create responsive websites using React and Bootstrap Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt malesuada massa.
              Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt mi, et malesuada massa. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt malesuada massa.
                Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt mi, et malesuada massa.."

      />
      <Services/>

      <Section
  icon="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
  title="Business Strategy"
  text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt mi, et malesuada massa. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt malesuada massa.
                Maecenas felis felis, vulputate sit amet mauris et, semper aliquam ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi vitae tincidunt mi, et malesuada massa."
/>

      <ImageSection
        title="Our Projects"
        text="Some of our amazing work."
        bg="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
      />

      <Section
        title="Contact"
        text="Email: xyz@gmail.com     |  Phone: 692-276 "

      />

      <Footer />
    </>
  );
}

export default App;