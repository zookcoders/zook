import { Typewriter } from "react-simple-typewriter";
import Particles from "./components/Particles";
import { FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa";
import { FaSquareArrowUpRight } from "react-icons/fa6";

function App() {
  return (
    <div className='container mx-auto px-4 relative min-h-screen'>
      
      {/* Background particles */}
      <div className='absolute inset-0 w-full h-full -z-10'>
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={160}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* Header */}
      <div className='flex flex-wrap justify-between items-center gap-4 text-cyan-500'> 
        <div className='font-bold flex gap-2 text-sm sm:text-lg xl:text-3xl text-green-500 font-inter'>
          <Typewriter
            words={['ZooK Coder']}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </div>

        {/* Social Buttons */}
        <div className='flex flex-wrap gap-2 items-center justify-center'>
          {/* YouTube button */}
          <button className='hover:text-red-600 duration-300 group relative overflow-hidden border px-3 py-1 rounded border-green-400 font-bold'>
            <span className='absolute inset-0 bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-0'></span>
            <a href="https://www.youtube.com/@ZooKCoder" className='flex items-center gap-1 relative z-10 text-green-400 '>
              <FaYoutube className='text-red-700 text-xl' /> YouTube
            </a>
          </button>

          {/* Instagram button */}
          <button className='group relative overflow-hidden border px-3 py-1 rounded border-green-400 font-bold'>
            <span className='absolute inset-0 bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-0'></span>
            <a href="https://www.Instagram.com/zookcoder" className='flex items-center gap-1 relative z-10 text-green-400'>
              <FaInstagram className='text-red-700 text-xl' /> Instagram
            </a>
          </button>

          {/* Telegram button */}
          <button className='group relative overflow-hidden border px-3 py-1 rounded border-green-400 font-bold bg-white'>
            <a href="https://t.me/zookcoder" className='flex items-center gap-1 transition-all duration-500'>
              <span className='text-blue-700 text-xl group-hover:translate-x-[300%] transition-all duration-500'><FaTelegram /></span>
              <span className='text-blue-700 group-hover:translate-x-[400%] transition-all duration-500'>Telegram</span>
              <span className='absolute left-3 -translate-x-[200%] group-hover:translate-x-0 text-blue-700 transition-all duration-500'>Join</span>
            </a>
          </button>
        </div>
      </div>

      {/* Centered Main Text */}
      <div className='mt-16 sm:mt-24 md:mt-32 lg:mt-40 flex items-center justify-center text-center'>
        <p className='font-bold font-sans text-xl sm:text-2xl md:text-3xl xl:text-5xl text-cyan-400 cursor-target'>
          Hello, <br />I am a full-stack developer
        </p>
      </div>

      {/* Footer */}
      <div className='absolute bottom-0 w-full py-4 flex justify-center'>
        <button className='group relative overflow-hidden px-3 py-2 border-b-2 border-cyan-400 text-cyan-400 hover:border-green-400 font-extrabold rounded-sm'>
          <span className='absolute inset-0 bg-green-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0'></span>
          <a href="https://t.me/numonov_dev" className='flex items-center gap-3 relative z-10 group-hover:text-black transition-colors duration-300'>
            Portfolio <FaSquareArrowUpRight />
          </a>
        </button>
      </div>
    </div>
  );
}

export default App