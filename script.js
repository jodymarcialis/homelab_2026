
const manual = new Freezeframe('.animated', {
trigger: false
});

document
.querySelector('.start')
.addEventListener('click', () => {
  manual.start();
});

document
.querySelector('.stop')
.addEventListener('click', () => {
  manual.stop();
});


let btn = document.getElementById("musicPlayer");
let audio = document.getElementById("audio");

  btn.addEventListener("click", () => {
    audio.currentTime = 0; // remet au début
    audio.play();
  });


  btn.addEventListener("click", async () => {
    if (audio.paused) {
      await audio.play();
      btn.textContent = "Pause";
    } else {
      audio.pause();
      btn.textContent = "Play";
    }
  });



  