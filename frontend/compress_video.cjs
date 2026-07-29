const ffmpegPath = require('@ffmpeg-installer/ffmpeg').path;
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const inputVideo = path.join(__dirname, 'public', 'loginpagevideo.mp4');
const outputVideo = path.join(__dirname, 'public', 'loginpagevideo_compressed.mp4');

console.log("Starting video compression...");
console.log("Input:", inputVideo);
console.log("Output:", outputVideo);

const ffmpeg = spawn(ffmpegPath, [
  '-i', inputVideo,
  '-vcodec', 'libx264',
  '-crf', '28',       // Constant Rate Factor (28 is good compression, lower is better quality)
  '-preset', 'fast',  // Fast compression
  '-movflags', '+faststart', // Web optimized (crucial for fast buffering)
  '-y',               // Overwrite output file
  outputVideo
]);

ffmpeg.stdout.on('data', (data) => {
  // console.log(`stdout: ${data}`);
});

ffmpeg.stderr.on('data', (data) => {
  // ffmpeg outputs progress to stderr
  console.log(`${data}`);
});

ffmpeg.on('close', (code) => {
  if (code === 0) {
    console.log("Compression completed successfully.");
    
    // Replace original file
    fs.renameSync(outputVideo, inputVideo);
    console.log("Replaced original video with compressed version.");
    
  } else {
    console.error(`FFmpeg process exited with code ${code}`);
  }
});
