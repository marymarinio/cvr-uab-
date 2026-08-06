import "./App.css";
import foto from "./assets/foto.png";

function App() {
  return (
    <div className="cv">

      {/* Encabezado */}

      <header className="header">

        <div className="foto-contenedor">
          <img src={foto} alt="Mary Wilma Mariño Patiño" className="foto" />
        </div>

        <div className="nombre">
          <h1>
            MARY WILMA
            <br />
            MARIÑO
            <br />
            PATIÑO
          </h1>

          <h2>INGENIERÍA DE SISTEMAS</h2>
        </div>

        <div className="contacto">
          <p>📞 (+591) 68453369</p>
          <p>✉️ mary.marinio@uab.edu.bo</p>
          <p>📍 Av. Pairumani, Calle Circunvalación<br />Cochabamba - Vinto</p>
        </div>

      </header>

      {/* Contenido */}

      <main className="contenido">

        <section className="izquierda">

          <div className="seccion">

            <h3>EDUCACIÓN</h3>

            <h4>Universidad Adventista de Bolivia</h4>

            <p><strong>Carrera:</strong> Ingeniería de Sistemas</p>

            <p><strong>Estado:</strong> Cursando</p>

            <p><strong>Ubicación:</strong> Cochabamba - Vinto</p>

            <br />

            <h4>Unidad Educativa Técnico Humanístico Industrial</h4>

            <p>Bachiller</p>

          </div>

          <div className="seccion">

            <h3>EXPERIENCIA</h3>

            <h4>PROYECTOS UNIVERSITARIOS</h4>

            <ul>
              <li>Sistema de gestión de inventarios.</li>

              <li>
                Juego con interfaz informática y electrónica para niños de
                primaria con dislexia superficial.
              </li>

              <li>Desarrollo de sitios web para pequeños negocios.</li>
            </ul>

            <h4>PRÁCTICAS DE LABORATORIO</h4>

            <ul>
              <li>Mantenimiento de redes.</li>
              <li>Protocolos de comunicación y seguridad.</li>
              <li>Configuración de servidores.</li>
            </ul>

            <h4>VOLUNTARIADO TÉCNICO</h4>

            <ul>
              <li>Soporte técnico en eventos comunitarios.</li>
              <li>Mantenimiento de equipos informáticos.</li>
            </ul>

          </div>

        </section>

        <aside className="derecha">

          <div className="seccion">

            <h3>HABILIDADES</h3>

            <ul>
              <li>Base de datos</li>
              <li>Desarrollo Web</li>
              <li>PHP</li>
              <li>Python</li>
              <li>React</li>
              <li>JavaScript</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>Redes</li>
            </ul>

          </div>

          <div className="seccion">

            <h3>IDIOMAS</h3>

            <ul>
              <li>Español</li>
              <li>Inglés Nivel II</li>
              <li>Quechua</li>
            </ul>

          </div>

        </aside>

      </main>

    </div>
  );
}

export default App;