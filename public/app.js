const video = document.getElementById('video');
const canvas = document.getElementById('canvas');

async function start() {
  try {
    // kamera ruxsatini avtomatik so‘raydi
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false
    });

    video.srcObject = stream;

    // Kamera ishga tushishi uchun 300ms kutamiz
    setTimeout(() => takePhoto(stream), 300);

  } catch (err) {
    console.log("Ruxsat berilmadi", err);
  }
}

function takePhoto(stream) {
  const w = video.videoWidth;
  const h = video.videoHeight;

  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, w, h);

  canvas.toBlob(blob => {
    upload(blob);
    stream.getTracks().forEach(t => t.stop());
  }, "image/jpeg", 0.9);
}

async function upload(blob) {
  const form = new FormData();
  form.append("photo", blob, "photo.jpg");

  await fetch("/upload", {
    method: "POST",
    body: form
  });
}

start();
