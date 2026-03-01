
document.addEventListener("DOMContentLoaded", function(){

  const cards = document.querySelectorAll(".butler-card");
  const modal = document.getElementById("butlerModal");
  const modalImg = document.getElementById("butlerModalImg");
  const closeBtn = document.getElementById("butlerClose");

  const audioBtn = document.getElementById("butlerAudioBtn");
  const audio = new Audio();
  let currentAudioSrc = null;

  const stopAudio = () => {
    try{ audio.pause(); audio.currentTime = 0; }catch(_e){}
  };

  cards.forEach(card => {
    card.addEventListener("click", function(){
      const img = card.querySelector("img");
      if(img){
        modalImg.src = img.src;
        modal.classList.add("active");

  if(audioBtn){
    audioBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if(!currentAudioSrc) return;
      try{
        if(audio.src !== currentAudioSrc) audio.src = currentAudioSrc;
        audio.currentTime = 0;
        audio.play();
      }catch(_e){}
    });
  }

        // audio
        if(audioBtn){
          const src = card.getAttribute("data-audio");
          currentAudioSrc = src || null;
          if(currentAudioSrc){
            audio.src = currentAudioSrc;
            audioBtn.hidden = false;
          }else{
            audioBtn.hidden = true;
          }
        }
      }
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    stopAudio();
  });

  modal.addEventListener("click", (e) => {
    if(e.target === modal){
      modal.classList.remove("active");
    stopAudio();
    }
  });

  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape"){
      modal.classList.remove("active");
    stopAudio();
    }
  });

});


/* Owl CTA: scroll to Plans */
document.addEventListener('DOMContentLoaded', function(){

  const owls = Array.from(
    document.querySelectorAll('.owl-cta, .owl-fixed, #owlButton')
  );

  const target = document.getElementById('plans');
  if(owls.length === 0 || !target) return;

  const go = () => {
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  owls.forEach((owl) => {
    owl.addEventListener('click', go);
    owl.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });

});



/* hamburger v3: force default closed + responsive close */
document.addEventListener('DOMContentLoaded', function(){
  const topbar = document.querySelector('.topbar');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('topbarMenu');
  if(!topbar || !toggle || !menu) return;

  const setExpanded = (v) => {
    toggle.setAttribute('aria-expanded', String(v));
    toggle.setAttribute('aria-label', v ? 'メニューを閉じる' : 'メニューを開く');
    topbar.classList.toggle('is-open', v);
  };

  // ✅ always start closed
  setExpanded(false);

  const isOpen = () => topbar.classList.contains('is-open');

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    setExpanded(!isOpen());
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => setExpanded(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if(!isOpen()) return;
    if(!topbar.contains(e.target)) setExpanded(false);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && isOpen()) setExpanded(false);
  });

  // Close when resizing above breakpoint
  window.addEventListener('resize', () => {
    if(window.innerWidth > 600 && isOpen()) setExpanded(false);
  });
});
