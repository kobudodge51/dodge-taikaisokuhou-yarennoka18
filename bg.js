/* Vanta.js（FOG）の動く背景：サンセットオレンジ × ジャパンブルー。動きを減らす設定の端末では止めて、静かなグラデーションのみ。 */
(function(){
  var fx=null,el=document.getElementById('vbg');
  var COL={
    dark:{highlightColor:0xE5202E,midtoneColor:0x3A1418,lowlightColor:0x1A0A0C,baseColor:0x0B0506,blurFactor:0.32,speed:0.9,zoom:0.9},
    light:{highlightColor:0xFF6B6B,midtoneColor:0xE88A90,lowlightColor:0xF2D8DA,baseColor:0xFBF5F5,blurFactor:0.36,speed:0.8,zoom:0.9}
  };
  function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
  function start(th){
    if(!el||!window.VANTA||!window.THREE||reduced())return;
    if(fx){try{fx.destroy()}catch(e){}fx=null}
    var o={el:el,mouseControls:false,touchControls:false,gyroControls:false,minHeight:200,minWidth:200,scale:1,scaleMobile:1};
    var c=COL[th==='light'?'light':'dark'];for(var k in c)o[k]=c[k];
    try{fx=window.VANTA.FOG(o);document.documentElement.classList.add('vanta-on')}catch(e){fx=null}
  }
  window.zjBg=start;
  start(document.documentElement.getAttribute('data-theme'));
  document.addEventListener('visibilitychange',function(){if(!fx)return;try{if(document.hidden&&fx.renderer)fx.renderer.setAnimationLoop&&0}catch(e){}});
})();
