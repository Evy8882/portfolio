import pfp from "../assets/pfp.png";
import downloadIco from "../assets/download-ico.png";
import curriculo from "../assets/Curriculo_Everton_Mancio.pdf";

function About() {
  return (
    <div className="about-container" id="about">
      <div className="content">
      <h1 className="appear">Sobre Mim</h1>
        <div className="appear">
          Sou um jovem programador de 18 anos com formação técnica em <b>Desenvolvimento de Sistemas</b>
          <br /> <br />
          Tenho experiência em desenvolvimento web, mobile e desktop, com foco em <b>Front-end</b> e <b>Back-end</b>.
          <br /> <br />
          Estou sempre em busca de novos desafios e oportunidades para aprimorar minhas habilidades e contribuir para projetos inovadores.
        </div>
        <br />
    
        <a href={curriculo} target="_blank" className="link-button">
            <img src={downloadIco} alt="Download" className="button-icon invert" />
            Baixar Currículo
        </a>

      </div>
      <div className="image-container appear">
        <img src={pfp} alt="Profile picture" />
      </div>
    </div>
  );
}

export default About;
