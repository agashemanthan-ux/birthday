import React, { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { 
  Heart, 
  Sparkles, 
  Gift, 
  Volume2, 
  VolumeX, 
  Music, 
  Cake, 
  BookOpen, 
  Camera, 
  ChevronRight, 
  Edit3, 
  Check, 
  RotateCcw,
  Smile
} from 'lucide-react'



export default function App() {
  // Page states
  const [currentPage, setCurrentPage] = useState('landing') // 'landing' or 'card'
  const [birthdayName, setBirthdayName] = useState("Smitha Ma'am")
  const [birthdayDate, setBirthdayDate] = useState("19 May")
  
  // Custom editing states
  const [isEditingName, setIsEditingName] = useState(false)
  const [isEditingDate, setIsEditingDate] = useState(false)
  const [tempName, setTempName] = useState("Smitha Ma'am")
  const [tempDate, setTempDate] = useState("19 May")

  // Theme configuration (Landing style follows the user image precisely)
  const [isMuted, setIsMuted] = useState(false)
  const [winkBear, setWinkBear] = useState(false)
  
  // Photo Slideshow configurations for landing page circular frame
  const [photoIndex, setPhotoIndex] = useState(0)
  const slideshowPhotos = ['/photo1.jpg', '/photo2.jpg', '/photo3.jpg', '/photo4.jpg', '/photo5.jpg', '/smitha.jpg']

  // All memory photos for the Polaroid Grid (3 per row)
  const memoriesPhotos = [
    { src: '/smitha.jpg', caption: 'Sweet Smile 😊', rotate: 'rotate-1' },
    { src: '/saree.jpg', caption: 'Traditional Grace ✨', rotate: '-rotate-2' },
    { src: '/photo1.jpg', caption: 'Rooftop Radiance 🌸', rotate: 'rotate-2' },
    { src: '/photo2.jpg', caption: 'Festive Joy 🌟', rotate: '-rotate-1' },
    { src: '/photo3.jpg', caption: 'Elegant Pose 💫', rotate: 'rotate-3' },
    { src: '/photo4.jpg', caption: 'Sweet Surprise 💖', rotate: '-rotate-2' },
    { src: '/photo5.jpg', caption: 'Cherished Bonding 🤗', rotate: 'rotate-1' }
  ]
  
  // Immersive Experience States (Page 2)
  const [activeTab, setActiveTab] = useState('letter') // 'letter', 'cake', 'memories', 'gift'
  const [isCardFlipped, setIsCardFlipped] = useState(false)
  const [candles, setCandles] = useState([true, true, true, true, true]) // 5 interactive candles
  const [wishMade, setWishMade] = useState(false)
  const [giftBoxOpen, setGiftBoxOpen] = useState(false)
  const [scratchProgress, setScratchProgress] = useState(0)
  const [couponRevealed, setCouponRevealed] = useState(false)

  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const mp3AudioRef = useRef(null)

  // Preload all high-res photos and heavy assets eagerly at startup to make them load instantly in the app
  useEffect(() => {
    const assetsToPreload = [
      '/smitha.jpg',
      '/saree.jpg',
      '/photo1.jpg',
      '/photo2.jpg',
      '/photo3.jpg',
      '/photo4.jpg',
      '/flower.png'
    ]
    assetsToPreload.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  // Initialize audio file ref
  useEffect(() => {
    mp3AudioRef.current = new Audio('/song2.mp3')
    mp3AudioRef.current.loop = true
    return () => {
      if (mp3AudioRef.current) {
        mp3AudioRef.current.pause()
      }
    }
  }, [])

  // Handle audio playback and ensure autoplay works on first user interaction
  useEffect(() => {
    const playAudio = () => {
      if (mp3AudioRef.current && !isMuted) {
        mp3AudioRef.current.play()
          .then(() => {
            // Audio successfully started! Clean up fallback interaction listeners
            document.removeEventListener('click', playAudio)
            document.removeEventListener('touchstart', playAudio)
            document.removeEventListener('keydown', playAudio)
          })
          .catch(err => {
            console.log("Audio play blocked by browser:", err)
          })
      }
    }

    if (mp3AudioRef.current) {
      if (!isMuted) {
        playAudio() // Attempt immediate play
        
        // Setup resilient listener hooks for first user interaction
        document.addEventListener('click', playAudio)
        document.addEventListener('touchstart', playAudio)
        document.addEventListener('keydown', playAudio)
      } else {
        mp3AudioRef.current.pause()
      }
    }

    return () => {
      if (mp3AudioRef.current) {
        mp3AudioRef.current.pause()
      }
      document.removeEventListener('click', playAudio)
      document.removeEventListener('touchstart', playAudio)
      document.removeEventListener('keydown', playAudio)
    }
  }, [isMuted])

  // Automatic photo slideshow that transitions smoothly every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % slideshowPhotos.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  // Confetti trigger helper
  const triggerConfetti = (type = 'basic') => {
    if (type === 'basic') {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      })
    } else if (type === 'stars') {
      const defaults = { spread: 360, ticks: 50, gravity: 0, decay: 0.94, startVelocity: 30, colors: ['FFE15D', 'F49D1A', 'FF1E56', '735F32'] }
      confetti({ ...defaults, particleCount: 40, scalar: 1.2, shapes: ['star'] })
      confetti({ ...defaults, particleCount: 20, scalar: 0.75 })
    } else if (type === 'rain') {
      const duration = 3 * 1000
      const end = Date.now() + duration
      const interval = setInterval(() => {
        if (Date.now() > end) return clearInterval(interval)
        confetti({
          startVelocity: 30,
          spread: 360,
          ticks: 60,
          origin: { x: Math.random(), y: Math.random() - 0.2 }
        })
      }, 200)
    } else if (type === 'boom') {
      // Big dramatic explosion from center + sides
      confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.65 },
        colors: ['#ee6073', '#FFE15D', '#F49D1A', '#FF1E56', '#4ade80', '#60a5fa']
      })
      
      // Left side diagonal burst
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.85 },
        colors: ['#ee6073', '#FFE15D', '#FF1E56', '#60a5fa']
      })
      
      // Right side diagonal burst
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.85 },
        colors: ['#ee6073', '#FFE15D', '#FF1E56', '#60a5fa']
      })
    }
  }

  // Handle candle blow/click
  const handleCandleClick = (index) => {
    if (!candles[index]) return
    
    // Play light pop sound synthesized via Web Audio API
    try {
      const popCtx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = popCtx.createOscillator()
      const gain = popCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(400, popCtx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(80, popCtx.currentTime + 0.15)
      gain.gain.setValueAtTime(0.1, popCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, popCtx.currentTime + 0.15)
      osc.connect(gain)
      gain.connect(popCtx.destination)
      osc.start()
      osc.stop(popCtx.currentTime + 0.15)
    } catch(e) {}

    const newCandles = [...candles]
    newCandles[index] = false
    setCandles(newCandles)

    // Trigger cute individual candle sparks
    confetti({
      particleCount: 10,
      spread: 30,
      origin: { y: 0.55, x: 0.43 + (index * 0.035) }
    })

    // If all candles blown out, make a wish!
    if (newCandles.every(c => !c)) {
      setWishMade(true)
      triggerConfetti('rain')
    }
  }

  // Scratch card canvas setup
  useEffect(() => {
    if (activeTab === 'gift' && giftBoxOpen && canvasRef.current && !couponRevealed) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      
      // Handle high DPI screens
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height

      // Draw metallic glittering scratch layer
      ctx.fillStyle = '#E2E8F0' // fallback base
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Add luxurious golden gradient
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      grad.addColorStop(0, '#e2b842')
      grad.addColorStop(0.3, '#fbe389')
      grad.addColorStop(0.5, '#e2b842')
      grad.addColorStop(0.7, '#fbe389')
      grad.addColorStop(1, '#c59d27')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add sparkling speckles
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
      for (let i = 0; i < 150; i++) {
        ctx.beginPath()
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, Math.PI * 2)
        ctx.fill()
      }

      // Add cute overlay text
      ctx.font = 'bold 18px "DynaPuff", sans-serif'
      ctx.fillStyle = '#42330b'
      ctx.textAlign = 'center'
      ctx.fillText('✨ Scratch to Reveal! ✨', canvas.width / 2, canvas.height / 2 + 5)
    }
  }, [activeTab, giftBoxOpen, couponRevealed])

  // Check scratch percentage
  const checkScratchPercentage = (ctx, w, h) => {
    const imgData = ctx.getImageData(0, 0, w, h)
    const pixels = imgData.data
    let cleared = 0
    // Check alpha values
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) cleared++
    }
    const percent = (cleared / (pixels.length / 4)) * 100
    setScratchProgress(Math.round(percent))
    if (percent > 55) {
      setCouponRevealed(true)
      triggerConfetti('boom')
    }
  }

  // Draw scratch stroke
  const scratch = (e) => {
    if (!isDrawingRef.current || !canvasRef.current || couponRevealed) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    
    // Get correct mouse/touch coordinate
    let clientX, clientY
    if (e.touches && e.touches[0]) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    const x = clientX - rect.left
    const y = clientY - rect.top

    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 22, 0, Math.PI * 2)
    ctx.fill()

    checkScratchPercentage(ctx, canvas.width, canvas.height)
  }

  // Trigger main transition to card page
  const enterBirthdayExperience = () => {
    setCurrentPage('card')
    setIsMuted(false) // Unmute automatically on enter for immediate cute chiptune music!
    setTimeout(() => {
      triggerConfetti('basic')
    }, 400)
  }

  // Reset the interactive items
  const resetEverything = () => {
    setCandles([true, true, true, true, true])
    setWishMade(false)
    setGiftBoxOpen(false)
    setCouponRevealed(false)
    setScratchProgress(0)
    setIsCardFlipped(false)
    triggerConfetti('stars')
  }

  return (
    <div className="min-h-screen bg-[#faefe9] font-outfit text-indigo-950 flex flex-col relative overflow-hidden selection:bg-pink-200 selection:text-pink-900 pb-12">
      {/* Dynamic Background Stars/Sparkles */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-30 z-0">
        <span className="absolute top-1/4 left-1/10 text-3xl font-bubble text-pink-400 rotate-12">✦</span>
        <span className="absolute top-1/3 right-1/8 text-2xl font-bubble text-yellow-500 -rotate-12">✦</span>
        <span className="absolute bottom-1/4 left-1/8 text-3xl font-bubble text-blue-400">✦</span>
        <span className="absolute bottom-1/3 right-1/12 text-2xl font-bubble text-orange-400 rotate-45">✦</span>
        <span className="absolute top-2/3 left-1/2 text-lg font-bubble text-pink-300">✦</span>
        <span className="absolute top-1/8 right-1/3 text-4xl font-bubble text-purple-400 -rotate-45">✦</span>
      </div>

      {/* Speaker / Audio Control Float */}
      <div className="absolute top-4 right-4 z-50 flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          {!isMuted && (
            <div className="flex items-center gap-1.5 bg-white/90 border-2 border-black rounded-full px-3 py-1 text-xs font-bubble box-shadow-retro animate-bounce">
              <Music className="w-3.5 h-3.5 text-pink-500 animate-spin" />
              <span>Playing Birthday Song 🎵</span>
            </div>
          )}
          
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 bg-pink-100 hover:bg-pink-200 active:translate-y-0.5 border-2 border-black rounded-full box-shadow-retro transition-all cursor-pointer z-50"
            title={isMuted ? "Play Music" : "Mute Music"}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-indigo-900" /> : <Volume2 className="w-5 h-5 text-pink-600 animate-pulse" />}
          </button>
        </div>
      </div>

      {/* =========================================================================
          LANDING PAGE (1st Page: Perfectly modeled after the user's design image)
          ========================================================================= */}
      {currentPage === 'landing' && (
        <div className="w-full max-w-5xl mx-auto px-4 pt-12 flex flex-col items-center justify-between flex-grow z-10 relative">
          
          {/* Top Hanging Flag Bunting */}
          <div className="absolute top-0 left-0 w-full flex justify-between px-4 md:px-12 pointer-events-none select-none z-20">
            {/* Left drape */}
            <svg width="220" height="90" viewBox="0 0 220 90" className="w-40 md:w-56 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <path d="M 0,10 Q 110,50 220,10" fill="none" stroke="#000" strokeWidth="2.5" strokeDasharray="4 2" />
              {/* Flags */}
              <polygon points="15,16 35,18 22,48" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
              <polygon points="50,21 70,22 58,52" fill="#fff" stroke="#000" strokeWidth="1.5" />
              <polygon points="85,24 105,23 93,54" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
              <polygon points="120,23 140,21 128,52" fill="#fff" stroke="#000" strokeWidth="1.5" />
              <polygon points="155,20 175,17 163,48" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
              <polygon points="190,14 210,10 198,40" fill="#fff" stroke="#000" strokeWidth="1.5" />
            </svg>

            {/* Right drape */}
            <svg width="220" height="90" viewBox="0 0 220 90" className="w-40 md:w-56 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <path d="M 0,10 Q 110,50 220,10" fill="none" stroke="#000" strokeWidth="2.5" strokeDasharray="4 2" />
              {/* Flags */}
              <polygon points="15,10 35,14 22,40" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
              <polygon points="50,17 70,20 58,48" fill="#fff" stroke="#000" strokeWidth="1.5" />
              <polygon points="85,21 105,23 93,52" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
              <polygon points="120,23 140,24 128,54" fill="#fff" stroke="#000" strokeWidth="1.5" />
              <polygon points="155,22 175,21 163,52" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
              <polygon points="190,18 210,16 198,46" fill="#fff" stroke="#000" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Main Card Graphic Box */}
          <div className="w-full bg-[#fbf4ee] border-4 border-black box-shadow-thick rounded-3xl p-6 md:p-12 mt-8 md:mt-16 flex flex-col md:flex-row gap-8 items-center justify-between relative overflow-hidden">
            
            {/* Background Cute Accents inside box */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-100 rounded-tl-full border-t-4 border-l-4 border-black pointer-events-none -mr-4 -mb-4 z-0"></div>
            
            {/* Decorative Stars inside Card */}
            <div className="absolute top-24 left-1/3 text-black text-xl font-bold">✦</div>
            <div className="absolute bottom-20 left-12 text-black text-lg font-bold">✦</div>
            <div className="absolute top-10 right-1/3 text-black text-xl font-bold">✦</div>
            <div className="absolute bottom-16 right-1/3 text-black text-lg font-bold">✦</div>

            {/* LEFT COLUMN: TITLE AND BIRTH DATE */}
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10">
              
              {/* Title Section */}
              <div className="relative mb-6">
                
                {/* Cute Floating Party Hat on the 'y' of Happy! */}
                <div className="absolute -top-12 left-44 w-14 h-14 animate-wobble-slow select-none pointer-events-none drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Party Hat cone */}
                    <polygon points="50,10 15,80 85,80" fill="#ee6073" stroke="#000" strokeWidth="4" />
                    {/* Yellow stripes */}
                    <path d="M 40,30 Q 50,45 60,30" fill="none" stroke="#fff" strokeWidth="3" />
                    <path d="M 30,50 Q 50,70 70,50" fill="none" stroke="#fff" strokeWidth="3" />
                    <path d="M 20,70 Q 50,90 80,70" fill="none" stroke="#fff" strokeWidth="3" />
                    {/* Pom pom */}
                    <circle cx="50" cy="10" r="8" fill="#000" stroke="#000" strokeWidth="2" />
                    <circle cx="50" cy="10" r="5" fill="#fff" />
                  </svg>
                </div>

                {/* HAPPY text */}
                <h2 className="font-bubble text-6xl md:text-7xl font-extrabold text-white text-outline-thick drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] leading-none select-none tracking-wide">
                  Happy
                </h2>
                
                {/* BIRTHDAY text */}
                <h1 className="font-bubble text-7xl md:text-8xl font-extrabold text-[#ee6073] text-outline-thick drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] leading-none tracking-wide mt-2">
                  Birthday
                </h1>
              </div>

              {/* DATE PILL */}
              <div className="relative mt-2">
                <div 
                  className="flex items-center gap-2 bg-[#ee6073] text-white border-2 border-black rounded-full px-6 py-2.5 box-shadow-retro select-none"
                >
                  <span className="text-black text-sm">★</span>
                  <span className="font-bubble font-bold tracking-wide text-xs md:text-sm text-outline-black">{birthdayDate}</span>
                  <span className="text-black text-sm">★</span>
                </div>
              </div>

              {/* Enter Button Action */}
              <div className="mt-8 flex flex-col items-center md:items-start">
                <button 
                  onClick={enterBirthdayExperience}
                  className="group flex items-center gap-3 bg-[#ee6073] hover:bg-[#f27e8d] text-white font-bubble font-bold text-lg md:text-xl border-3 border-black rounded-2xl px-8 py-4 box-shadow-thick hover:scale-105 active:translate-y-1 transition-all cursor-pointer"
                >
                  <Gift className="w-6 h-6 text-yellow-300 animate-bounce group-hover:rotate-12" />
                  <span>Unwrap Your Surprise!</span>
                  <ChevronRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-xs text-indigo-950/60 font-semibold mt-3 italic">
                  *Click button or Teddy Bear to unlock your customized surprise*
                </p>
              </div>

            </div>

            {/* RIGHT COLUMN: CIRCULAR PORTRAIT WITH PHOTO */}
            <div className="flex-1 flex flex-col items-center justify-center z-10 mt-6 md:mt-0">
              
              {/* Circular Window Frame */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 select-none">
                
                {/* Wavy Floating Pink Balloon Tied to Bear Frame */}
                <div className="absolute -top-16 -left-8 md:-top-24 md:-left-12 w-20 md:w-24 h-48 pointer-events-none animate-float-slow z-30">
                  <svg viewBox="0 0 100 200" className="w-full h-full drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    {/* Balloon Body */}
                    <ellipse cx="50" cy="50" rx="35" ry="42" fill="#ee6073" stroke="#000" strokeWidth="2.5" />
                    {/* Shiny highlight */}
                    <ellipse cx="38" cy="35" rx="10" ry="15" fill="#fff" opacity="0.4" />
                    {/* Triangle knot */}
                    <polygon points="50,90 44,100 56,100" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
                    {/* Wave String */}
                    <path d="M 50,100 Q 60,130 45,160 T 55,200" fill="none" stroke="#000" strokeWidth="2" />
                  </svg>
                </div>

                {/* Right Side Pink Balloon */}
                <div className="absolute -bottom-8 -right-6 md:-bottom-12 md:-right-8 w-16 md:w-20 h-44 pointer-events-none animate-float-delayed z-30">
                  <svg viewBox="0 0 100 200" className="w-full h-full drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <ellipse cx="50" cy="50" rx="30" ry="36" fill="#ee6073" stroke="#000" strokeWidth="2.5" />
                    <ellipse cx="40" cy="38" rx="8" ry="12" fill="#fff" opacity="0.4" />
                    <polygon points="50,85 45,95 55,95" fill="#ee6073" stroke="#000" strokeWidth="1.5" />
                    <path d="M 50,95 Q 40,125 55,155 T 45,190" fill="none" stroke="#000" strokeWidth="2" />
                  </svg>
                </div>

                {/* Overlapping Heart Mini-Badge "Happy Birthday To You" (Top Right) */}
                <div className="absolute -top-4 -right-2 w-16 h-16 rounded-full bg-[#ee6073] border-2 border-black flex items-center justify-center box-shadow-retro rotate-12 z-20 hover:scale-110 active:rotate-0 transition-all cursor-pointer" title="Sweet Birthday wishes!">
                  <div className="relative text-center text-white flex flex-col items-center">
                    <Heart className="w-5 h-5 fill-red-500 stroke-black text-red-500 animate-pulse" />
                    <span className="text-[7px] font-bubble font-bold leading-none tracking-tighter text-outline-black mt-0.5">HAPPY<br />HEART</span>
                  </div>
                </div>

                {/* Overlapping White Smiley Face (Bottom Left) */}
                <div 
                  className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white border-2 border-black flex items-center justify-center box-shadow-retro -rotate-12 z-30 hover:rotate-12 hover:scale-110 transition-transform cursor-pointer"
                  onClick={() => triggerConfetti('stars')}
                >
                  <svg viewBox="0 0 100 100" className="w-12 h-12">
                    <circle cx="50" cy="50" r="45" fill="#fff" />
                    {/* Smiling Face Outline */}
                    <circle cx="35" cy="40" r="6" fill="#000" />
                    <circle cx="65" cy="40" r="6" fill="#000" />
                    <path d="M 25,58 Q 50,80 75,58" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Interactive Speech Bubble saying Best Ma'am! */}
                <div className="absolute top-1/4 left-46 bg-white border-2 border-black rounded-2xl px-2.5 py-1.5 box-shadow-retro z-20 animate-bounce">
                  <div className="flex items-center gap-1 font-bubble text-xs font-bold text-pink-600">
                    <span>Best Ma'am!</span>
                    <Sparkles className="w-3.5 h-3.5 text-yellow-500 fill-yellow-200 stroke-black" />
                  </div>
                  {/* Bubble tail */}
                  <div className="absolute bottom-1.5 -left-1.5 w-3 h-3 bg-white border-b-2 border-l-2 border-black rotate-45 z-0"></div>
                </div>

                {/* THE MAIN BEAR WINDOW CONTAINER */}
                <div 
                  className="w-full h-full rounded-full border-4 border-black bg-white overflow-hidden relative cursor-pointer hover:border-[#ee6073] group transition-all"
                  onClick={() => {
                    triggerConfetti('basic')
                  }}
                >
                  {/* Grid/Striped Background of window */}
                  <div className="absolute inset-0 bg-[radial-gradient(#f0e4dc_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-60 z-0"></div>

                  {/* Image of Smitha Ma'am */}
                  <img 
                    src="/smitha.jpg" 
                    alt="Smitha Ma'am" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108 relative z-10"
                  />
                </div>

              </div>

              {/* NAME PILL */}
              <div className="relative mt-6 select-none">
                <div 
                  className="flex items-center gap-2 bg-[#ee6073] text-white border-2 border-black rounded-full px-8 py-2.5 box-shadow-retro"
                >
                  <span className="text-red-600 animate-pulse">❤</span>
                  <span className="font-handwritten text-lg tracking-wide text-outline-black">{birthdayName}</span>
                  <span className="text-red-600 animate-pulse">❤</span>
                </div>
              </div>

            </div>

          </div>

          {/* Sweet Footer credits */}
          <div className="text-center font-bold text-xs text-indigo-950/40 uppercase tracking-widest mt-8 z-10">
            Designed for {birthdayName} • Built with React & Tailwind CSS
          </div>

        </div>
      )}

      {/* =========================================================================
          PAGE 2: IMMERSIVE BIRTHDAY SURPRISE DASHBOARD
          ========================================================================= */}
      {currentPage === 'card' && (
        <div className="w-full max-w-4xl mx-auto px-4 pt-4 flex flex-col items-center z-10 animate-fade-in-down">
          
          {/* Back Navigation Bar */}
          <div className="w-full flex items-center justify-between mb-6">
            <button 
              onClick={() => {
                setCurrentPage('landing')
              }}
              className="group flex items-center gap-2 bg-white hover:bg-pink-50 text-indigo-900 border-2 border-black rounded-xl px-4 py-2 text-xs md:text-sm font-bubble box-shadow-retro transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 transition-transform group-hover:-rotate-45" />
              <span>Back to Banner</span>
            </button>

            <div className="flex items-center gap-2 bg-[#ee6073] text-white border-2 border-black rounded-full px-5 py-2 box-shadow-retro text-xs md:text-sm font-bubble">
              <span className="animate-pulse">🎁</span>
              <span>Surprising <strong className="font-handwritten text-base text-outline-black">{birthdayName}</strong>!</span>
            </div>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="w-full grid grid-cols-4 gap-2 md:gap-4 mb-6 z-10">
            {[
              { id: 'letter', label: 'Surprise Card', icon: BookOpen, color: 'bg-emerald-100 text-emerald-800 border-emerald-400' },
              { id: 'cake', label: 'Blow Candles', icon: Cake, color: 'bg-amber-100 text-amber-800 border-amber-400' },
              { id: 'memories', label: 'Memories', icon: Camera, color: 'bg-blue-100 text-blue-800 border-blue-400' },
              { id: 'gift', label: 'Scratch Gift', icon: Gift, color: 'bg-pink-100 text-pink-800 border-pink-400' }
            ].map(tab => {
              const IconComp = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    triggerConfetti('stars')
                  }}
                  className={`flex flex-col md:flex-row items-center justify-center gap-1.5 md:gap-2.5 p-3 md:py-4 md:px-6 rounded-2xl border-2 border-black font-bubble text-[11px] md:text-sm box-shadow-retro cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-[#ee6073] text-white scale-102 translate-y-0.5 shadow-none' 
                      : 'bg-white hover:bg-pink-50'
                  }`}
                >
                  <IconComp className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? 'text-yellow-300 animate-bounce' : 'text-[#ee6073]'}`} />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* TAB CONTENTS CONTAINER (Glassmorphic Premium Box) */}
          <div className="w-full bg-white/95 border-3 border-black box-shadow-thick rounded-3xl p-6 md:p-10 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
            
            {/* Visualizer bars at the top of activeSurprise block */}
            {!isMuted && (
              <div className="absolute top-2 w-full flex justify-center items-end gap-1 h-6 z-0 opacity-40">
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-[#ee6073] rounded-full origin-bottom animate-music-bar"
                    style={{ 
                      height: '14px',
                      animationDelay: `${i * 0.08}s`
                    }}
                  />
                ))}
              </div>
            )}

            {/* TAB CONTENT: THE 3D FLIPPING SURPRISE CARD */}
            {activeTab === 'letter' && (
              <div className="flex flex-col items-center w-full max-w-md z-10 py-4">
                <p className="text-xs md:text-sm text-indigo-900/60 font-bold mb-4 uppercase tracking-widest text-center">
                  ✨ Hover or Click card to flip it open! ✨
                </p>

                {/* 3D Card Scene */}
                <div 
                  className="w-64 h-80 md:w-72 md:h-96 [perspective:1000px] cursor-pointer"
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                >
                  {/* Folding Card Body */}
                  <div className={`w-full h-full relative duration-700 [transform-style:preserve-3d] ${isCardFlipped ? '[transform:rotateY(-180deg)]' : ''}`}>
                    
                    {/* CARD FRONT PAGE */}
                    <div className="absolute inset-0 w-full h-full rounded-2xl border-3 border-black bg-pink-100 flex flex-col items-center justify-between p-6 box-shadow-retro [backface-visibility:hidden] z-20">
                      <div className="w-full flex justify-between">
                        <Heart className="w-6 h-6 fill-red-500 stroke-black text-red-500 animate-pulse" />
                        <Sparkles className="w-6 h-6 text-yellow-500 animate-spin" />
                      </div>

                      <div className="text-center flex flex-col items-center">
                        <h3 className="font-bubble text-3xl text-outline-thick text-[#ee6073] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                          To The Best
                        </h3>
                        <h4 className="font-handwritten text-4xl text-indigo-950 mt-1">
                          {birthdayName}
                        </h4>
                        
                        <div className="w-28 h-28 mt-4 animate-float-slow">
                          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                            {/* Layer cake graphic */}
                            <rect x="20" y="60" width="60" height="25" rx="5" fill="#ee6073" stroke="#000" strokeWidth="2.5" />
                            <rect x="30" y="40" width="40" height="20" rx="4" fill="#fff" stroke="#000" strokeWidth="2.5" />
                            <circle cx="50" cy="28" r="5" fill="#fcd34d" stroke="#000" strokeWidth="2" />
                            <path d="M 50,23 Q 48,15 50,10 Q 52,15 50,23" fill="#ef4444" stroke="#000" strokeWidth="1.5" />
                          </svg>
                        </div>
                      </div>

                      <p className="font-bubble text-xs text-[#ee6073] border-2 border-black rounded-lg px-3 py-1 bg-white box-shadow-retro">
                        CLICK TO OPEN ✉
                      </p>
                    </div>

                    {/* CARD INSIDE BACK PAGE */}
                    <div className="absolute inset-0 w-full h-full rounded-2xl border-3 border-black bg-[#fdfaf6] flex flex-col p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] z-10 relative overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(#f0e4dc_1px,transparent_1px)] [background-size:10px_10px] opacity-40 z-0"></div>
                      
                      <div className="z-10 flex flex-col h-full justify-between">
                        <div>
                          <h3 className="font-bubble text-lg text-pink-600 border-b-2 border-dashed border-pink-200 pb-1">
                            Dear {birthdayName},
                          </h3>
                          
                          <p className="font-outfit text-[11px] md:text-xs text-indigo-950 font-medium leading-relaxed mt-3">
                            Happy Birthday to the most wonderful teacher! 🎂✨
                          </p>
                          <p className="font-outfit text-[11px] md:text-xs text-indigo-950 font-medium leading-relaxed mt-2">
                            You are not just a teacher, but a true inspiration for all of us 🌸💖
                          </p>
                          <p className="font-outfit text-[11px] md:text-xs text-indigo-950 font-medium leading-relaxed mt-2">
                            Your kindness, patience, and guidance make every student feel special 😊📚
                          </p>
                          <p className="font-outfit text-[11px] md:text-xs text-indigo-950 font-medium leading-relaxed mt-2">
                            The world is brighter because of amazing teachers like you 🌍🌟
                          </p>
                          <p className="font-handwritten text-base text-pink-600 mt-3 rotate-[-2deg] text-center">
                            Wishing you a day filled with happiness, smiles, and lots of love! 🎉🎁
                          </p>
                        </div>

                        <div className="flex justify-between items-center text-xs font-bold text-pink-400 mt-2">
                          <span>{birthdayDate}</span>
                          <span>Close [x]</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: THE INTERACTIVE CAKE & CANDLE BLOW GAME */}
            {activeTab === 'cake' && (
              <div className="flex flex-col items-center justify-center w-full max-w-md z-10 py-2">
                <h3 className="font-bubble text-2xl md:text-3xl text-outline-thin text-[#ee6073] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-center mb-1">
                  Make a Birthday Wish!
                </h3>
                <p className="text-xs text-indigo-900/60 font-bold mb-6 text-center uppercase tracking-wider">
                  {wishMade ? "🎉 Your wishes will come true! 🎉" : "✨ Click/Tap on each candle flame to blow it out! ✨"}
                </p>

                {/* Layered Birthday Cake */}
                <div className="relative w-64 h-72 flex flex-col justify-end items-center mt-6">
                  
                  {/* Candlesticks & Interactive Flames */}
                  <div className="flex justify-center items-end gap-3.5 absolute bottom-[135px] w-full z-20">
                    {candles.map((isLit, idx) => (
                      <div 
                        key={idx} 
                        className="flex flex-col items-center cursor-pointer transition-all hover:scale-110 active:scale-95"
                        onClick={() => handleCandleClick(idx)}
                        title={isLit ? "Blow out!" : "Blown out!"}
                      >
                        {/* Interactive Flickering Flame */}
                        {isLit ? (
                          <div className="w-3.5 h-6 bg-amber-400 rounded-full relative animate-pulse flex justify-center items-end drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]">
                            {/* Flame core */}
                            <div className="w-1.5 h-3 bg-red-500 rounded-full mb-0.5"></div>
                          </div>
                        ) : (
                          // Cute grey smoke plume after blowing out
                          <div className="w-3.5 h-6 flex justify-center items-end relative overflow-visible">
                            <span className="text-[10px] text-indigo-900/30 font-extrabold animate-bounce select-none">💨</span>
                          </div>
                        )}
                        {/* Wax Stick */}
                        <div className={`w-2.5 h-10 border border-black rounded-t-sm box-shadow-retro ${
                          idx % 2 === 0 ? 'bg-pink-300' : 'bg-blue-300'
                        }`} />
                      </div>
                    ))}
                  </div>

                  {/* Cake Top Plate Cream */}
                  <div className="w-28 h-8 rounded-full border-2 border-black bg-white box-shadow-retro absolute bottom-[125px] z-10" />

                  {/* Cake Tier 2 (Top small layer) */}
                  <div className="w-36 h-14 bg-pink-100 border-3 border-black rounded-2xl box-shadow-thick absolute bottom-[75px] z-10 overflow-hidden flex items-center justify-around px-2">
                    {/* Cream Drips */}
                    <div className="absolute top-0 w-full flex justify-between px-1">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-4 h-3 bg-pink-200 border-b-2 border-x-2 border-black rounded-b-full" />
                      ))}
                    </div>
                    {/* Decorative Cherries */}
                    <span className="text-red-500 text-xs">🍒</span>
                    <span className="text-red-500 text-xs">🍒</span>
                    <span className="text-red-500 text-xs">🍒</span>
                  </div>

                  {/* Cake Tier 1 (Large base layer) */}
                  <div className="w-56 h-22 bg-[#ee6073] border-3 border-black rounded-3xl box-shadow-thick relative z-0 overflow-hidden flex items-center justify-around">
                    {/* Cream Drips */}
                    <div className="absolute top-0 w-full flex justify-between px-2">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-5 h-4.5 bg-pink-100 border-b-2 border-x-2 border-black rounded-b-full" />
                      ))}
                    </div>
                    {/* Cream stars decoration */}
                    <span className="text-white text-lg font-bubble font-bold">★</span>
                    <span className="text-white text-lg font-bubble font-bold">★</span>
                    <span className="text-white text-lg font-bubble font-bold">★</span>
                  </div>

                  {/* Elegant Golden Platter */}
                  <div className="w-64 h-6 bg-yellow-400 border-3 border-black rounded-full box-shadow-thick" />
                </div>

                {wishMade && (
                  <div className="mt-8 bg-amber-50 border-2 border-black rounded-2xl p-4 box-shadow-retro text-center animate-bounce">
                    <p className="font-bubble text-sm text-yellow-700 flex items-center justify-center gap-1.5">
                      <Heart className="w-4 h-4 fill-red-500 text-red-500 stroke-none" />
                      <span>Blow complete! Congratulations, {birthdayName}!</span>
                    </p>
                    <button 
                      onClick={resetEverything}
                      className="mt-2 text-xs font-bold text-indigo-950 underline hover:text-[#ee6073]"
                    >
                      Light candles again
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: POLAROID GRID (3 PHOTOS PER ROW ON LARGE SCREENS) */}
            {activeTab === 'memories' && (
              <div className="flex flex-col items-center w-full z-10 py-2">
                <h3 className="font-bubble text-2xl md:text-3xl text-outline-thin text-[#ee6073] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-center mb-1">
                  Sweet Memories
                </h3>
                <p className="text-xs text-indigo-900/60 font-bold mb-6 text-center uppercase tracking-wider">
                  📸 Click on any Polaroid card to shower magical confetti! 📸
                </p>

                {/* Grid layout containing 3 photos per row on md+ screens */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-4xl px-2 mt-4">
                  {memoriesPhotos.map((photo, index) => (
                    <div 
                      key={index}
                      className={`bg-white border-2 border-black p-4 pb-6 box-shadow-thick transition-all relative cursor-pointer transform hover:scale-105 active:scale-98 hover:rotate-0 hover:z-20 ${photo.rotate}`}
                      onClick={() => triggerConfetti(index % 2 === 0 ? 'basic' : 'stars')}
                    >
                      {/* Retro sticky tape decoration at the top */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-yellow-100/70 border-x border-black/10 rotate-1 shadow-sm z-20"></div>

                      {/* Photo Container */}
                      <div className="w-full aspect-square border-2 border-black rounded-lg overflow-hidden bg-slate-100 relative">
                        <img 
                          src={photo.src} 
                          alt={photo.caption} 
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                      </div>
                      
                      {/* Caption */}
                      <h4 className="font-handwritten text-[#ee6073] text-base md:text-lg text-center mt-4 font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                        {photo.caption}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT: 3D GIFT BOX & CANVAS-BASED SCRATCHSurprise */}
            {activeTab === 'gift' && (
              <div className="flex flex-col items-center justify-center w-full max-w-sm z-10 py-2">
                <h3 className="font-bubble text-2xl md:text-3xl text-outline-thin text-[#ee6073] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-center mb-1">
                  Unwrap Your Present!
                </h3>
                <p className="text-xs text-indigo-900/60 font-bold mb-6 text-center uppercase tracking-wider">
                  {!giftBoxOpen 
                    ? "🎁 Click the box to cut ribbon and reveal! 🎁" 
                    : couponRevealed 
                      ? "🎉 Secret Gift Unlocked! 🎉"
                      : `Scratching... (${scratchProgress}%)`
                  }
                </p>

                {/* 3D Gift Box Animation */}
                {!giftBoxOpen ? (
                  <div 
                    className="w-48 h-48 cursor-pointer flex flex-col justify-end items-center relative group"
                    onClick={() => {
                      setGiftBoxOpen(true)
                      triggerConfetti('basic')
                    }}
                  >
                    {/* Satin ribbon loop */}
                    <div className="absolute top-10 w-8 h-8 rounded-full border-3 border-black bg-[#ee6073] group-hover:scale-110 active:scale-95 transition-transform" />
                    
                    {/* Lid */}
                    <div className="w-44 h-10 bg-pink-100 border-3 border-black rounded-xl box-shadow-thick group-hover:-translate-y-1.5 transition-transform relative z-10">
                      {/* Vertical Ribbon */}
                      <div className="w-6 h-full bg-[#ee6073] border-x-2 border-black mx-auto" />
                    </div>

                    {/* Bottom box */}
                    <div className="w-40 h-32 bg-pink-300 border-3 border-black rounded-b-2xl box-shadow-thick relative z-0 flex items-center justify-center">
                      <div className="w-6 h-full bg-[#ee6073] border-x-2 border-black absolute inset-y-0" />
                      
                      <span className="font-bubble text-white text-3xl font-extrabold text-outline-thick drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] z-10">
                        OPEN
                      </span>
                    </div>
                  </div>
                ) : (
                  // Open Envelope/Gift revealing canvas scratcher
                  <div className="w-full flex flex-col items-center animate-fade-in-down">
                    
                    {/* Coupon Box Container */}
                    <div className="w-full border-3 border-black rounded-2xl bg-white p-4 box-shadow-retro relative overflow-hidden flex flex-col items-center">
                      <div className="absolute -top-6 -right-6 w-12 h-12 rounded-full bg-yellow-300 border-2 border-black" />
                      
                      {/* Fixed height relative container to perfectly match sizes of canvas and underlay */}
                      <div className="w-full h-80 relative overflow-hidden rounded-xl border-2 border-dashed border-pink-300 bg-pink-50">
                        
                        {/* Scratch Flower Bouquet hidden underneath */}
                        <div className={`w-full h-full flex flex-col items-center justify-center relative z-0 ${couponRevealed ? 'animate-pop-in' : ''}`}>
                          <img 
                            src="/flower.png" 
                            alt="Flower Bouquet" 
                            className="w-full h-full object-contain p-2"
                          />
                        </div>

                        {/* Golden Scratch Overlay Canvas */}
                        {!couponRevealed && (
                          <canvas
                            ref={canvasRef}
                            className="absolute inset-0 w-full h-full cursor-crosshair z-10"
                            onMouseDown={(e) => { isDrawingRef.current = true; scratch(e) }}
                            onMouseMove={scratch}
                            onMouseUp={() => isDrawingRef.current = false}
                            onMouseLeave={() => isDrawingRef.current = false}
                            onTouchStart={(e) => { isDrawingRef.current = true; scratch(e) }}
                            onTouchMove={scratch}
                            onTouchEnd={() => isDrawingRef.current = false}
                          />
                        )}
                      </div>
                    </div>

                    {couponRevealed && (
                      <div className="mt-6 flex flex-col items-center animate-bounce">
                        <div className="flex items-center gap-1.5 bg-yellow-100 border-2 border-black rounded-full px-4 py-2 box-shadow-retro text-xs font-bubble font-bold text-yellow-800">
                          <Smile className="w-4 h-4 text-yellow-600 fill-yellow-200 stroke-black" />
                          <span>A special bouquet for the best teacher ever! 🌸❤️</span>
                        </div>
                        <button
                          onClick={resetEverything}
                          className="mt-3 text-xs font-bold text-indigo-950 underline hover:text-[#ee6073]"
                        >
                          Wrap present again
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Magical bottom tip */}
          <div className="flex items-center gap-1.5 bg-indigo-950 text-white rounded-full px-5 py-2.5 border-2 border-black box-shadow-retro text-xs font-bubble font-bold uppercase mt-8 animate-pulse select-none">
            <span>✨ Tap anywhere to trigger sparks! ✨</span>
          </div>

        </div>
      )}
    </div>
  )
}
