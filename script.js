document.addEventListener('DOMContentLoaded',()=>{
  const envelope=document.getElementById('envelope');
  const openBtn=document.getElementById('openBtn');
  const cardWrapper=document.getElementById('cardWrapper');
  const frontCard=document.querySelector('.card.front');
  const backCard=document.querySelector('.card.back');
  const leftFlap=document.getElementById('leftFlap');
  const rightFlap=document.getElementById('rightFlap');

  function openEnvelope(){
    envelope.classList.add('open');
    cardWrapper.style.opacity='1';
    cardWrapper.style.animation='floatIn 1s ease forwards';
    openBtn.style.display='none';
    // Flaps rotate
    leftFlap.style.transform='rotateY(-120deg)';
    rightFlap.style.transform='rotateY(120deg)';
    cardWrapper.style.pointerEvents='auto';
  }

  function closeEnvelope(){
    envelope.classList.remove('open');
    cardWrapper.style.opacity='0';
    cardWrapper.style.animation='';
    frontCard.style.opacity='1';
    backCard.style.opacity='0';
    frontCard.style.transform='rotateY(0deg)';
    backCard.style.transform='rotateY(180deg)';
    openBtn.style.display='block';
    leftFlap.style.transform='rotateY(0deg)';
    rightFlap.style.transform='rotateY(0deg)';
    cardWrapper.style.pointerEvents='none';
  }

  openBtn.addEventListener('click', openEnvelope);

  leftFlap.addEventListener('click', closeEnvelope);
  rightFlap.addEventListener('click', closeEnvelope);

  cardWrapper.addEventListener('click',()=>{
    if(frontCard.style.opacity==='1'){
      frontCard.style.opacity='0';
      backCard.style.opacity='1';
      frontCard.style.transform='rotateY(180deg)';
      backCard.style.transform='rotateY(0deg)';
    } else {
      frontCard.style.opacity='1';
      backCard.style.opacity='0';
      frontCard.style.transform='rotateY(0deg)';
      backCard.style.transform='rotateY(180deg)';
    }
  });
});
