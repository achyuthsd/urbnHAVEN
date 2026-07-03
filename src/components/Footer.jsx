import { useNavigate } from "react-router-dom"
const Footer = () => {
  const navi = useNavigate()

 
  return (
    <div>
      <div className="footmain">
        <div className="footbody">
            <div className="fleft">
                <div className="fhead1"><i class="fa-solid fa-house houseto"></i><span id="dsa">urbn</span>HAVEN</div>
                <div className="fhead2">Designing architectural experiences that balance form, function and emotion that cater to the needs of customers</div>
                <div className="fhead3"><i class="fa-regular fa-copyright"></i> 2026 URBNHAVEN | ALL RIGHTS RESERVED</div>
            </div>
            <div className="fright">
                <div className="practice">
                    <ul>
                        <li onClick={()=>{navi('/')}}>HOME</li>
                        <li onClick={()=>{navi('/browse')}}>BROWSE</li>
                        <li onClick={()=>{navi('/services')}}>SERVICES</li>
                        <li onClick={()=>{navi('/contact')}}>CONTACT</li>
                
                    </ul>
                </div>
                <div className="social">
                      <ul>
                        <li><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
  INSTAGRAM
</a></li>
                        <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
  FACEBOOK
</a></li>
                        <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
  LINKEDIN
</a></li>
                        <li><a href="https://www.x.com" target="_blank" rel="noopener noreferrer">
  X
</a></li>
                       
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
