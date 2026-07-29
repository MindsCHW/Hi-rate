import React, { useState, useEffect, useRef } from 'react';

const VIDEOS = [
  '/login_bg_video/1.mp4',
  '/login_bg_video/2.mp4',
  '/login_bg_video/3.mp4',
  '/login_bg_video/4.mp4',
];

const CROSSFADE_DURATION = 1000; // 1000ms transition

const BackgroundVideoLoop = () => {
  const [activeLayer, setActiveLayer] = useState('A'); 
  const [layerAVideoIndex, setLayerAVideoIndex] = useState(0);
  const [layerBVideoIndex, setLayerBVideoIndex] = useState(1);
  
  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const rAFRef = useRef(null);
  const isCrossfading = useRef(false);

  useEffect(() => {
    const checkTime = () => {
      const activeVideo = activeLayer === 'A' ? videoARef.current : videoBRef.current;
      const nextVideo = activeLayer === 'A' ? videoBRef.current : videoARef.current;
      
      if (activeVideo && activeVideo.duration && !isCrossfading.current) {
        // Trigger crossfade exactly CROSSFADE_DURATION ms before the video ends
        if (activeVideo.duration - activeVideo.currentTime <= CROSSFADE_DURATION / 1000) {
          isCrossfading.current = true;
          
          // Start the incoming video immediately
          if (nextVideo) {
             nextVideo.play().catch(e => console.error("Autoplay prevented:", e));
          }
          
          // Switch active layer to trigger the CSS opacity transition crossfade
          setActiveLayer(activeLayer === 'A' ? 'B' : 'A');
          
          // After the crossfade completes, prepare the old layer for its next turn
          setTimeout(() => {
             if (activeLayer === 'A') {
                // Layer A just faded out. Assign it the video that comes after B.
                setLayerAVideoIndex((layerBVideoIndex + 1) % VIDEOS.length);
                if (videoARef.current) {
                   videoARef.current.pause();
                   videoARef.current.currentTime = 0;
                }
             } else {
                // Layer B just faded out. Assign it the video that comes after A.
                setLayerBVideoIndex((layerAVideoIndex + 1) % VIDEOS.length);
                if (videoBRef.current) {
                   videoBRef.current.pause();
                   videoBRef.current.currentTime = 0;
                }
             }
             isCrossfading.current = false;
          }, CROSSFADE_DURATION);
        }
      }
      rAFRef.current = requestAnimationFrame(checkTime);
    };
    
    rAFRef.current = requestAnimationFrame(checkTime);
    
    return () => {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current);
    };
  }, [activeLayer, layerAVideoIndex, layerBVideoIndex]);

  // Handle initial play on mount
  useEffect(() => {
     if (videoARef.current) {
        videoARef.current.play().catch(e => console.error(e));
     }
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen z-0 overflow-hidden bg-black">
      <video
        ref={videoARef}
        src={VIDEOS[layerAVideoIndex]}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
          activeLayer === 'A' ? 'opacity-100 z-10' : 'opacity-0 z-0'
        }`}
        muted
        playsInline
      />
      <video
        ref={videoBRef}
        src={VIDEOS[layerBVideoIndex]}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
          activeLayer === 'B' ? 'opacity-100 z-10' : 'opacity-0 z-0'
        }`}
        muted
        playsInline
      />
    </div>
  );
};

export default BackgroundVideoLoop;
