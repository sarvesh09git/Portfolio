import React from 'react'
import "./Portfolio.css"
import galaxy from "./videos/galaxy 1.mp4"
import blackhole from "./videos/blackhole.mp4"
import video from "./videos/hero-video.mp4"
import img  from "./images1/grid1.png"
import img1  from "./images1/skillsimage.png"
import img2  from "./images1/passion.png"
import img3 from "./images1/digital.png"
import video1 from "./videos/glob.mp4"
import video2 from "./videos/project2.mp4"
import video3 from "./videos/flipcart.mp4"
import video4 from "./videos/coffee.mp4"



const Portfolio = () => {
  return (
    <>
<div className="container">
  <video src={galaxy} autoPlay muted loop ></video>

  <header>
    <div className="left">
      <h1><span className="gradient">Portfolio</span></h1>
    </div>
 <ul>
  <li><a href=''>About</a></li>
    <li><a href=''>Skills</a></li>
  <li><a href=''>Projects</a></li>
 </ul>

 <div className="box-icons">
  <a href=''><i className='bx bxl-youtube'></i></a>
  <a href=''><i className='bx bxl-github' ></i></a>
  <a href=''><i className="bx bxl-instagram"></i>
</a>
 </div>
 
  </header>

  <div className="blackhole">
    <video src={blackhole} loop autoPlay muted plays-Inline></video>
  </div>

  <section className="hero">
    <div className="hero-info">
      <div className="herotitle">
        <i class='bx bxl-sketch' ></i>
        Fond-end Developer Portfolio
      </div>

<h1>Providing <span className='gradient'>the best</span>  project <span className='gradient'>experience</span></h1>

<p>Hi!! I am experienced front end developer.</p>
<button className='btn'>   <span className="gradient"><i class='bx bx-send' ></i> Contact</span> </button>
    </div>

    <div className="hero-video">
      <video src={video} autoPlay loop muted playsInline></video>
    </div>

  </section>

  <section className="info-section">
    <h1 className="section-title"> <span className='gradient'>HI!! Everyone</span>🙋</h1>
    <div className="info-cards">
      <div className="card">
        <h1 className='head1'> <span className='gradient'>I'm Sarvesh</span></h1>
        <p>Hi, I’m Sarvesh, a passionate Front-End Developer.
I build responsive and modern websites using HTML, CSS, JavaScript, and React.
I enjoy creating clean UI designs and smooth user experiences.
</p>
        <img src={img} alt="card image" />
      </div>

      <div className="card">
        <h1 className='head2'>  <span className='gradient'> Tech Knowledge</span></h1>
        <p>I have strong technical knowledge in HTML, CSS, JavaScript, and React JS.
I build responsive user interfaces using Bootstrap and Tailwind CSS.
</p>
        <img src={img1} alt="card image" />
      </div>

      <div className="card">
        <p>HTML • CSS • JavaScript • React JS  
Bootstrap • Tailwind CSS • Git • GitHub  
VS Code </p>
<video src={video1} loop autoPlay muted playsInline></video>  
 </div>

      <div className="card">
        <h1 className='head3'> <span className="gradient">My passion for coding</span> </h1>
        <p>My passion for coding comes from the joy of problem-solving and creating scalable, responsive applications that deliver great user experiences.</p>
        <img src={img2} alt="card image" />
      </div>    
    </div>
  </section>

  <section className="my-project">
    <h1 className="projects">  <span className='gradient'>My Projects</span> 🧑‍💻</h1>
    <div className="project-card">
      <div className="project-video">
        <video src={video2}></video>
      </div>
      <div className="project-info">
        <h1>My  <span className='gradient'>portfolio</span> website</h1>
      <p>Portfolio Website is a modern personal website developed using React JS along with HTML and CSS. It highlights projects, skills, and personal information through a clean, responsive, and component-based user interface.</p>
      </div>
    </div>


    <div className="project-card">
      <div className="project-video">
        <video src={video3}></video>
      </div>
      <div className="project-info">
        <h1>My <span className='gradient'> Flipcart</span>  Website </h1>
      <p>Flipkart Static Website is a front-end web project created using HTML and CSS. It showcases a visually appealing layout of an e-commerce platform with product sections, banners, and navigation design. This project focuses on responsive design, styling, and user interface structure without any backend functionality.</p>
      </div>
    </div>


    <div className="project-card">
      <div className="project-video">
        <video src={video4}></video>
      </div>
      <div className="project-info">
        <h1>My <span className='gradient'>Coffee</span> Website</h1>
      <p>Coffee Website is a static front-end project built using HTML and CSS. It presents an attractive coffee shop layout with sections like home, menu, and products, focusing on clean design, styling, and user-friendly interface without backend functionality.</p>
      </div>
    </div>
  </section>


 


 <section className="skills-section">
      <h1 className="section-title autoDisplay">
       <span className="gradient">My Skills</span>  🧠
      </h1>

      <div className="skills-box autoDisplay">
        <img
          className="skills-image"
          src={img3}
          alt="skills"
        />

        <div className="Designer">
          <h1 className="gradient">
            Designer <i className="bx bx-laptop"></i>
          </h1>
          <p>
            I have expertise in HTML, CSS, JavaScript,Reactjs,Bootstrap and design tools like
            canva. My strength lies in blending aesthetics with
            functionality to create seamless user experiences.
          </p>
        </div>

        <div className="coder">
          <h1 className="gradient">
            Coder <i className="bx bx-code-block"></i>
          </h1>
          <p>
            I’m skilled in HTML, CSS, JavaScript, and frameworks like React
             and made many website
            
          </p>
        </div>
      </div>
    </section>

  <section className="contact-section">
      <h1 className="section-title autoDisplay"> <span className='gradient'>Let's talk</span>📞</h1>

      <div className="social-box autoBlur">
        <a href="#">
          <i className="bx bxs-phone"></i> +91 7758967264
        </a>

        <a href="#">
         <i class='bx bx-envelope' ></i> shidodkarsarvesh@gmail.com
        </a>

        <a href="#">
          <i class='bx bxl-whatsapp'></i> 7758967264
        </a>

        <div className="social-icons">
          <a href="#"><i className="bx bxl-youtube"></i></a>
          <a href="#"><i className="bx bxl-twitter"></i></a>
          <a href="#"><i className="bx bxl-facebook-circle"></i></a>
        </div>
      </div>

      <div className="contact-box ">
        

        <p>Full Name</p>
        <input placeholder="Your Full name" type="text" />

        <p>Email Address</p>
        <input placeholder="Your Email" type="email" />


        <button>
          <span className="gradient">Send Message</span> 
        </button>
      </div>
    </section>


</div>
    </>
  )
}

export default Portfolio
