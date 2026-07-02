import { assets } from '../../assets/assets'
import "./Footer.css";
function Footer() {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        
      <div className="footer-content-left">
        <img src={assets.logo} alt="" />
        <p>Screenshot mein footer ka text yeh hai:

```
Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
```</p>
<div className="footer-social-icon">
    <img src={assets.facebook_icon} alt="" />
    <img src={assets.twitter_icon} alt="" />
    <img src={assets.linkedin_icon} alt="" />
</div>
      </div>
      <div className="footer-content-center">
 <h2>COMPANY</h2>
 <ul>
    <li>Home</li>
    <li>About us</li>
    <li>Delivery</li>
    <li>privacy policy</li>
 </ul>
      </div>
      <div className="footer-content-right">
<h2>GET IN TOUCH</h2>
<ul>
    <li>03070303022</li>
    <li>food-delivery@gmail.com</li>
</ul>
      </div>
      </div>
      <hr />
      <p className='footer-cpoyright'>cpoyright 2025 @ Tamato.com -ALL Right  Reseverd.</p>
    </div>
  )
}

export default Footer



// import { assets } from '../../assets/assets'
// import "./Footer.css";

// function Footer() {
//   return (
//     <div className='footer' id='footer'>

//       <div className="footer-Content">

//         <div className="footer-Content-left">
//           <img src={assets.logo} alt="" />
//           <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda nesciunt, iure nemo atque necessitatibus alias rerum vel eius architecto quae consectetur, suscipit odio eum, veniam maiores sapiente vitae blanditiis laborum.</p>
//           <div className="footer-social-icon">
//             <img src={assets.facebook_icon} alt="" />
//             <img src={assets.twitter_icon} alt="" />
//             <img src={assets.linkedin_icon} alt="" />
//           </div>
//         </div>

//         <div className="footer-content-Center">
//           <h2>COMPANY</h2>
//           <ul>
//             <li>Home</li>
//             <li>About us</li>
//             <li>Delivery</li>
//             <li>Privacy Policy</li>
//           </ul>
//         </div>

//         <div className="footer-Content-Right">
//           <h2>GET IN TOUCH</h2>
//           <ul>
//             <li>03070303022</li>
//             <li>food-delivery@gmail.com</li>
//           </ul>
//         </div>

//       </div>

//       <hr />
//       <p className='footer-copyright'>Copyright 2025 @ Tomato.com - All Rights Reserved.</p>

//     </div>
//   )
// }

// export default Footer