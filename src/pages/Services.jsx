import { useNavigate } from "react-router-dom"
const Services = () => {

    const scrollsToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
    const navi = useNavigate()
  return (
    <div>
      <div className="chat-icon" onClick={scrollsToTop}>
<i class="fa-solid fa-angle-up"></i>
      </div>

        
      <div className="mainservices">
        <div className="expertise">
            <div className="exphead">OUR EXPERTISE</div>
            <div className="expbody">
                We offer a range of bespoke services designed to transform your environment into a sanctuary of minimalist luxury. From structural overhauls to the final layer of styling.
            </div>
        </div>
        <div className="bservices">
            <div className="bsl">
                <div className="ser">
                    SERVICE 01
                </div>
                <div className="reno">RENOVATIONS</div>
                <div className="renodesc">
                    A comprehensive approach to structural transformation. We manage everything from conceptual architectural plans to procurement and site management. This service is for clients seeking a complete evolution of their space with uncompromising attention to detail.
                </div>
                <div className="arch">
                    <div className="arch1">
                        <div className="arch11">01</div>
                        <div className="arch12">ARCHITECTURAL PLANNING</div>
                    </div>
                    <div className="arch1">
                        <div className="arch11">02</div>
                        <div className="arch12">MATERIAL SPECIFICATION</div>
                    </div>
                    <div className="arch1">
                        <div className="arch11">01</div>
                        <div className="arch12">PROJECT MANAGEMENT</div>
                    </div>
                </div>
                    <div className="kk">KNOW MORE &gt;</div>
            </div>
            <div className="bsr"></div>
        </div>
        <div className="renotiermain">
            <div className="renotier">
                <div className="renovhead">
                    RENOVATION TIER
                </div>
                <div className="tiers">
                    <div className="tier1">
                        <div className="tier11 tt1">ESSENTIAL</div>
                        <div className="tier12 tt1">$150/sqft</div>
                        <div className="tier13 tt1">Surface level upgrades, lighting & overhaul</div>
                    </div>
                    <div className="tier1">
                        <div className="tier11 tt1">SIGNATURE</div>
                        <div className="tier12 tt1">$275/sqft</div>
                        <div className="tier13 tt1">Full spatial reconfiguration, custom build</div>
                    </div>
                    <div className="tier1 ghu">
                        <div className="tier11 tt1">PREMIUM</div>
                        <div className="tier12 tt1">$850/sqft</div>
                        <div className="tier13 tt1">Fully premium equipped build, fully customizable</div>
                    </div>
                    
                </div>
            </div>
        </div>
        <div className="s3main">
            <div className="s3headmain">
                <div className="s3head1 uuu">SERVICE 02</div>
                <div className="s3head2 uuu">Virtual Consultations</div>
                <div className="s3head3 uuu">Expert guidance, regardless of location. Perfect for those who want professional direction while managing their own implementation. We provide the vision; you bring it to life.</div>
            </div>
            <div className="s3fal">
                <div className="fall">
                    <div className="fallbox">
                        <div className="box1">Design Deep Dive</div>
                        <div className="box2">A 90-minute intensive video session to solve specific layout dilemmas, color palette choices, or material selection questions.</div>
                        <div className="box3">$550.00</div>
                        <div className="box4">BOOK SESSION</div>
                    </div>
                </div>
                <div className="fall">
                    <div className="fallbox">
                        <div className="box1">E - Design Package</div>
                        <div className="box2">A digital design roadmap including mood boards, 2D floor plans, and a comprehensive shoppable product list for one room.</div>
                        <div className="box3">$1850.00</div>
                        <div className="box4">START PROJECT</div>
                    </div>
                </div>
               
            </div>
        </div>
        <div className="proposalmain">
            <div className="pror">
                <div className="probody">
                   <div className="prohead">
                    Ready to <span className="kjh">define your space?</span>
                   </div>
                   <div className="request">
                    <button className="probtn" onClick={()=>{navi('/contact')}}>
                        REQUEST A PROPOSAL
                    </button>
                   </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Services

