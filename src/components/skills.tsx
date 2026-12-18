import SpotlightCard from './SpotlightCard';

function Skills() {
  return (
    <div className="skills-container" id="skills">
      <h1 className="appear">{"< "}Habilidades{" />"}</h1>
      <div className="skills-list">
        <SpotlightCard className="skills-group appear">
          <div className="skills-group-header">
            <h2 className="appear">Front-end</h2>
          </div>
          <div className="skills-group-items">
            <div className="skill-tag" title="Linguagem de marcação para estruturar páginas web">
              <i className="devicon-html5-plain"></i> HTML
            </div>
            <div className="skill-tag" title="Linguagem de estilo para estilizar páginas web">
              <i className="devicon-css3-plain"></i> CSS
            </div>
            <div className="skill-tag" title="Linguagem de programação para interatividade em páginas web">
              <i className="devicon-javascript-plain"></i> JavaScript
            </div>
            <div className="skill-tag" title="Biblioteca JavaScript para criar interfaces de usuário">
              <i className="devicon-react-original"></i> React/Native
            </div>
            <div className="skill-tag" title="Framework para estilização de componentes com classes utilitárias">
              <i className="devicon-nextjs-plain"></i> Next.js
            </div>
            <div className="skill-tag" title="Plataforma para criar aplicações móveis com React Native">
              <i className="devicon-expo-plain"></i> Expo
            </div>
            <div className="skill-tag" title="Biblioteca para estilização de componentes">
              <i className="devicon-tailwindcss-plain"></i> Tailwind CSS
            </div>
            <div className="skill-tag" title="Biblioteca para estilização de componentes">
              <i className="devicon-bootstrap-plain"></i> Bootstrap
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="skills-group appear">
          <div className="skills-group-header">
            <h2 className="appear">Back-end</h2>
          </div>
          <div className="skills-group-items">
            <div className="skill-tag" title="Linguagem de programação para desenvolvimento web">
              <i className="devicon-php-plain"></i> PHP
            </div>
            <div className="skill-tag" title="Ambiente de execução JavaScript no lado do servidor">
              <i className="devicon-nodejs-plain"></i> Node.js
            </div>
            <div className="skill-tag" title="Framework para criar APIs e aplicações web com Node.js">
              <i className="devicon-express-original"></i> Express
            </div>
            <div className="skill-tag" title="Linguagem de programação versátil e poderosa">
              <i className="devicon-python-plain"></i> Python
            </div>
            <div className="skill-tag" title="Microframework web para Python">
              <i className="devicon-flask-original"></i> Flask
            </div>
            <div className="skill-tag" title="Linguagem de programação focada em segurança e desempenho">
              <i className="devicon-rust-plain"></i> Rust
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="skills-group appear">
          <div className="skills-group-header">
            <h2 className="appear">Outros</h2>
          </div>
          <div className="skills-group-items">
            <div className="skill-tag" title="Sistema de controle de versão para rastrear mudanças no código">
              <i className="devicon-git-plain"></i> Git
            </div>
            <div className="skill-tag" title="Plataforma para hospedagem e colaboração de código">
              <i className="devicon-github-original"></i> Github
            </div>
            <div className="skill-tag" title="Sistema de gerenciamento de banco de dados relacional">
              <i className="devicon-mysql-plain"></i> MySQL
            </div>
            <div className="skill-tag" title="Superset do JavaScript que adiciona tipagem estática">
              <i className="devicon-typescript-plain"></i> Typescript
            </div>
            <div className="skill-tag" title="Editor de código-fonte popular entre desenvolvedores">
              <i className="devicon-vscode-plain"></i> VS Code
            </div>
            <div className="skill-tag" title="Plataforma para containerização e virtualização leve">
              <i className="devicon-docker-plain"></i> Docker
            </div>
            <div className="skill-tag" title="Software de banco de dados orientado a documentos livre">
              <i className="devicon-mongodb-plain"></i> MongoDB
            </div>
            <div className="skill-tag" title="Plataforma de banco de dados em nuvem para aplicativos móveis e web">
              <i className="devicon-firebase-plain"></i> Firebase
            </div>
            <div className="skill-tag" title="Sistema operacional de código aberto baseado em Unix">
              <i className="devicon-linux-plain"></i> Linux
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

export default Skills;