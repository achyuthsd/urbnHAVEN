

const Browse = () => {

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
      <div className="browsemain">
        <div className="maincurated">
            <div className="cura-head">
            Curated Spaces.
            </div>
            <div className="cura-desc">
                A collection of architectural narratives, where light meets materiality in perfect equilibrium.
            </div>
            <div className="allwrks">
                <div className="allw">ALL WORKS</div>
                <div className="allw">RESIDENTIAL</div>
                <div className="allw">COMMERCIAL</div>
                <div className="allw">LUXURY</div>
            </div>

        </div>
        <div className="bgallerymain">
            <div className="bgallery">
                <div className="bgall">
                    <div className="bpic"></div>
                    <div className="bdesc">
                        <div className="bdesc1">RESIDENTIAL</div>
                        <div className="bdesc2">
                            <div className="d1">The Sandstone Loft</div>
                            <div className="d2"><i className="fa-solid fa-arrow-up-right-from-square"></i></div>
                        </div>
                    </div>
                </div>
                <div className="bgall">
                    <div className="bpic pic22"></div>
                    <div className="bdesc">
                        <div className="bdesc1">RESIDENTIAL</div>
                        <div className="bdesc2">
                            <div className="d1">Crimson Balley</div>
                            <div className="d2"><i className="fa-solid fa-arrow-up-right-from-square"></i></div>
                        </div>
                    </div>
                </div>
                <div className="bgall">
                    <div className="bpic pic33"></div>
                    <div className="bdesc">
                        <div className="bdesc1">RESIDENTIAL</div>
                        <div className="bdesc2">
                            <div className="d1">Pearl White</div>
                            <div className="d2"><i className="fa-solid fa-arrow-up-right-from-square"></i></div>
                        </div>
                    </div>
                </div>
                <div className="bgall">
                    <div className="bpic pic44"></div>
                    <div className="bdesc">
                        <div className="bdesc1">RESIDENTIAL</div>
                        <div className="bdesc2">
                            <div className="d1">Rudimentary Porsum</div>
                            <div className="d2"><i className="fa-solid fa-arrow-up-right-from-square"></i></div>
                        </div>
                    </div>
                </div>
                <div className="bgall">
                    <div className="bpic pic55"></div>
                    <div className="bdesc">
                        <div className="bdesc1">RESIDENTIAL</div>
                        <div className="bdesc2">
                            <div className="d1">Cave Platina</div>
                            <div className="d2"><i className="fa-solid fa-arrow-up-right-from-square"></i>  </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
        <div className="elemain">
            <div className="elebody">
                <div className="elehead">
                    Elevate Your Space.
                </div>
                <div className="elebtn">
                    <button className="startproj">
                        START YOUR PROJECT
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Browse
