// src/App.jsx
import Orb from './components/Orb.jsx';
import Navbar from './components/Navbar.jsx';
import RotatingText from './components/ScrollText.jsx';
import MagicBento from './components/MagicBento.jsx';
import { GiAccordion } from 'react-icons/gi';
import Accordin from './components/Accordin.jsx'
import Footer from './components/Footer.jsx';
export default function App() {
  return (
    <>
      {/* STARRY BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-[#060010] overflow-hidden">
  <Orb
    hoverIntensity={0.5}
    rotateOnHover={true}
    hue={0}
    forceHoverState={false}
  />
      </div>

      {/* HERO SECTION */}
      <main className="relative z-10 pt-[162px] md:pt-52 pb-[55px] flex flex-col items-center px-6 min-w-[100%]">
        <Navbar />
        <span className='text-white text-md md:xl lg:5xl my-6 text-center font-semibold'>In a <b>Threads</b> full of spindles I saw <b>You <i>(Web Development.)</i></b></span>
        <div className="flex items-center justify-center px-4 py-3 bg-white/5 backdrop-blur-md  rounded-full shadow-2xl font-cursive mb-4">
          <div>
            <span className="text-[#E0E7FF] text-sm md:text-base relative -z-50 font-semibold">
              Welcome to my portfolio website!
            </span>
          </div>
        </div>

        <div className="text-center space-y-[40px] md:space-y-11 max-w-5xl w-full ">
          <h1 className="text-[#F8FAFC] font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight">
            I am <span className="text-[#F8FAFC] underline-inset-3 decoration-[#F8FAFC]/50">(Saim)</span>
          </h1>

          {/* ROTATING TEXT */}
          <div className="h-12 sm:h-14 md:h-16 flex items-center mt-6 justify-center">
            <RotatingText
              texts={['Developer', 'Designer', 'SEO Expert', 'Freelancer']}
              mainClassName="inline-block text-4xl px-5 py-4 text-white font-bold rounded-full shadow-2xl bg-white/5 backdrop-blur-md "
              textClassName="px-6 py-5 min-h-[50px] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold"
              staggerFrom="last"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-120%' }}
              staggerDuration={0.035}
              splitLevelClassName="overflow-hidden"
              transition={{ type: 'spring', damping: 28, stiffness: 380 }}
              rotationInterval={2200}
            />
          </div>

          {/* Please Choose Me Section */}
          <div className="max-w-3xl mx-auto min-w-[100%] text-[#CBD5E1] text-3xl leading-relaxed font-medium relative top-2 px-4">
            <div className='text-left min-w-[100%]  p-4 text-4xl mb-0'>
              <span className='relative bottom-5 z-99 text-white'><h2>My Qualities:</h2></span>
            </div>
            <MagicBento
              textAutoHide={false}
              enableStars={true}
              enableSpotlight={true}
              enableBorderGlow={true}
              enableTilt={true}
              enableMagnetism={true}
              clickEffect={false}
              spotlightRadius={10}
              particleCount={300}
              glowColor="19, 30, 71"
            />
          </div>
          <div className='text-left w-[100%] p-5 text-4xl'>
            <span className='relative bottom-[20px] z-99 text-white'><h2>Why choose me?</h2>
            </span>
            <Accordin className='mt-7' />
          </div>
          <div className='text-center md:text-left w-[100%] p-5 text-4xl text-white'>
            <span className='relative bottom-[20px] z-99 text-white'><h2>About Me:</h2>
            </span>
           <p className="text-lg text-white leading-relaxed">
  Hi, I’m a <b>Professional Web Developer</b> from <b>Multan</b>. I began my coding journey in <b>2024</b> and, despite facing some breaks along the way, I’ve grown passionate about building modern, functional web experiences.  
  I’ve created several projects — including a <b>Password Manager</b> 
   (<a href="https://passwordworld.vercel.app/" className="text-gray-300 hover:text-gray-100">Passwordworld.com</a>) 
  and a <b>UI Clone</b> &nbsp 
  (<a href="https://sicario.vercel.app/" className="text-gray-300 hover:text-gray-100">Sicario.com</a>) — 
  both of which deepened my understanding of <b>React.js</b> and front-end development.  
  I’m currently a <b>10th-grade student</b> who loves to learn, experiment, and create visually appealing digital experiences.  
</p>
          </div>
        </div>
      </main>
      <Footer />

      {/* SCROLL SPACE */}
    </>
  );
}