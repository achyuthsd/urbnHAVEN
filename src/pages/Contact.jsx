
const Contact = () => {

const scrollsToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 

alert('Submitted Successfully!')
  };



  return (
    <div>
      <div className="chat-icon" onClick={scrollsToTop}>
<i class="fa-solid fa-angle-up"></i>
      </div>
      <div className="conmain">
        <div className="con-head">
            <div className="conhhead">Begin Your Architectural Journey</div>
            <div className="condesc">We partner with individuals who value the intersection of spatial discipline and serene luxury. Let's discuss your vision.</div>
        </div>
        <div className="conform">
          <div className="maincon">
            <div className="contactus">Contact Us</div>
            <form action="submit" onSubmit={handleSubmit}>
            <div className="inpflex">
              <div className="conname">
              <div className="conname1">Name:</div>
              <input type="text" className="coninp" required/>
            </div>
            <div className="conname">
              <div className="conname1">Phone No:</div>
              <input type="text" className="coninp" required/>
            </div>
            <div className="conname">
              <div className="conname1">Email:</div>
              <input type="text" className="coninp" required/>
            </div>
            <div className="conname">
              
              <textarea type="text" className="coninp" placeholder="Type something..." required/>
            </div>
            <div className="sub">
              <button className="subbtn" type="submit" >SUBMIT</button>
            </div>
            </div>
           </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
