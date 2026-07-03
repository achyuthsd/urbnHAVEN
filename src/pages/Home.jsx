import { useNavigate } from "react-router-dom"
const Home = () => {

  
  const navi = useNavigate()


const scrollsToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  
  return (
    <div>
      <div className="chat-icon" onClick={scrollsToTop}>
<i class="fa-solid fa-angle-up"></i>
      </div>
      <div className="homemain">
        <div className="front">
          <div className="picmid">
            <div className="art">
              THE ART OF SERENITY
            </div>
            <div className="artdesc">
              Creating Curated Architectural Spaces that Breathe
            </div>
            <div className="port">
              <button className="portfolio" onClick={()=>{navi('/browse')}}>VIEW PORTFOLIO&nbsp;&gt;</button>
            </div>
          </div>
        </div>
        <div className="philomain">
          <div className="philo">
            <div className="philol">
              <div className="our1">OUR PHILOSOPHY &nbsp;<i class="fa-solid fa-chevron-right"></i><i class="fa-solid fa-chevron-right"></i></div>
              <div className="our2">
                <span id="aqw">Architectural discipline  meets human warmth.</span>
              </div>
              <div className="our3">
                We believe that a space should be a quiet frame for the lives lived within it. Our approach centers on the mastery of light, material integrity, and the luxury of negative space.
                <br />
                At urbnHAVEN, we eschew trends in favor of timeless proportions. Each project is a bespoke atelier journey, refining the essentials until only beauty and function remain.
              </div>
              <div className="our4">
                <button className="readour">
                  READ OUR STORY <i class="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
            <div className="philor"></div>
          </div>
        </div>
        <div className="projectmain">
          <div className="projecthead">
            <div className="pl">
              <div className="selected">SELECTED WORKS</div>
              <div className="featured">Featured Projects</div>
            </div>
            <div className="pr">
              <div className="viewall">VIEW ALL</div>
            </div>
          </div>
          <div className="projgrid">
            <div className="grid1">
              <div className="gpic"></div>
              <div className="gpicdesc">
                <div className="title">The Glass House</div>
                <div className="titledesc">RESIDENTIAL | NEW YORK, NY</div>
              </div>
            </div>
            <div className="grid1">
              <div className="gpic gpic2"></div>
              <div className="gpicdesc">
                <div className="title">Monolith Kitchen</div>
                <div className="titledesc">RESIDENTIAL | LOS ANGELES, CA</div>
              </div>
            </div>
            <div className="grid1">
              <div className="gpic gpic3"></div>
              <div className="gpicdesc">
                <div className="title">Traveltime Spa</div>
                <div className="titledesc">HOSPITALITY | TOKYO, JP</div>
              </div>
            </div>
            <div className="grid1">
              <div className="gpic gpic4"></div>
              <div className="gpicdesc">
                <div className="title">Infinity Pool</div>
                <div className="titledesc">RESIDENTIAL | NEW YORK, NY</div>
              </div>
            </div>
            
          </div>
        </div>
          <div className="contact">
            <div className="consub">
              <div className="inq">
                INQUIRE
              </div>
              <div className="atelier">
                Start Your Atelier Journey.
                
              </div>
              <div className="atdesc">
                We are currently accepting new projects for 2026. Contact our studio to discuss your vision for a curated architectural space.
              </div>
              <div className="grpbtn">
                <button className="con" onClick={()=>{navi('/contact')}}>CONTACT US</button>
                <button className="pro" onClick={()=>{navi('/services')}}>SERVICES</button>
              </div>
            </div>
          </div>
      </div>
    </div>
  )
}
export default Home
