/* Elísio · frase em curva puxada pelo Elísio
   Uso: dentro de <section class="verse">, no lugar do <svg class="vd">: <elisio-verso></elisio-verso>
        + <script src="elisio-verso.js" defer></script>
   IMPORTANTE: remova o script antigo da .verse (o que mexe no startOffset da .slide), senão os dois brigam.
   Como funciona: a posição vem só da rolagem (quem controla é a pessoa), então roda igual com "Reduzir movimento".
   Rolando para baixo, o Elísio sai correndo para a direita pela curva, puxando a frase pela guia terracota,
   e os dois passam da margem da tela. Parado, ele senta e espera. Rolando para cima, a frase volta. */
(() => {
  const SVG = `<svg class="vd" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="overflow:visible"> <path id="elisio-arc" data-p="arc" d="M-1500 200S-340 140 -60 250C220 360 420 90 720 170S1180 330 1500 110S1900 60 2300 140S2900 220 3300 170S4100 110 4600 160" fill="none"/> <path data-p="leash" d="" fill="none" stroke="#c0694f" stroke-width="3.2" stroke-linecap="round"/> <text font-size="38"><textPath data-p="tp" href="#elisio-arc" startOffset="0">Não temas, porque eu sou contigo. <tspan class="ref">Isaías 41:10</tspan></textPath></text> <g data-p="dog"> <g data-p="run"><g data-f="0" style="display:none"><g transform="rotate(-3 100 120)"><g transform="rotate(24 40.0 98)"><path d="M40.0 98 C22.0 90 16.0 74 22.0 62" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round"/></g><path d="M66.0 118.0 L44.8 129.3 L27.3 145.6" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="30.3" cy="146.6" rx="8.5" ry="6" fill="#2a2523"/><path d="M134.0 116.0 L153.7 129.8 L173.3 143.5" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="176.3" cy="144.5" rx="8.5" ry="6" fill="#2a2523"/><path d="M36.0 110 C36.0 86 66.0 82 95.0 84 C134.0 84 156.0 74 158.0 94 C160.0 114 148.0 130 128.0 132 L56.0 136 C40.0 136 36.0 126 36.0 110 Z" fill="#2a2523"/><path d="M60.0 120.0 L41.1 134.8 L25.0 152.6" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="28.0" cy="153.6" rx="8.5" ry="6" fill="#2a2523"/><path d="M138.0 118.0 L160.3 127.0 L181.0 139.0" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="184.0" cy="140.0" rx="8.5" ry="6" fill="#2a2523"/><path d="M46.0 106 C56.0 94 78.0 100 76.0 120" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/><g transform="translate(142.0 86)"><path d="M-24 2 C-8 8 10 8 24 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><circle cx="24" cy="4" r="3.2" fill="none" stroke="#fff" stroke-width="2.4"/><g transform="rotate(0)"> <path d="M-36 -62 C-44 -58 -46 -50 -42 -44 C-36 -48 -32 -54 -30 -60 Z" fill="#2a2523"/> <circle cx="-6" cy="-40" r="34" fill="#2a2523"/> <ellipse cx="38" cy="-32" rx="28" ry="23" fill="#2a2523"/> <path d="M-4 -74 C-6 -84 4 -90 14 -86 C6 -84 2 -80 2 -72 Z" fill="#2a2523"/> <g  transform="rotate(28 -10 -62)"> <path d="M-12 -68 C-38 -62 -52 -30 -48 -6 C-46 10 -30 16 -20 8 C-10 0 -4 -30 -6 -60 Z" fill="#2a2523"/> <path d="M-6 -56 C-4 -30 -8 -6 -18 4 C-26 10 -36 9 -42 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/> </g> <path d="M13 -48 L17 -39 M25 -50 L29 -41" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.8"/> </g></g></g></g><g data-f="1" style="display:none"><g transform="rotate(2 100 120)"><g transform="rotate(14 45.0 108)"><path d="M45.0 108 C27.0 100 21.0 84 27.0 72" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round"/></g><path d="M71.0 128.0 L57.2 147.7 L55.1 171.6" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="58.1" cy="172.6" rx="8.5" ry="6" fill="#2a2523"/><path d="M129.0 126.0 L135.2 149.2 L139.4 172.8" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="142.4" cy="173.8" rx="8.5" ry="6" fill="#2a2523"/><path d="M41.0 120 C41.0 96 71.0 92 95.0 94 C129.0 94 151.0 84 153.0 104 C155.0 124 143.0 140 123.0 142 L61.0 146 C45.0 146 41.0 136 41.0 120 Z" fill="#2a2523"/><path d="M65.0 130.0 L54.9 151.8 L54.9 175.8" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="57.9" cy="176.8" rx="8.5" ry="6" fill="#2a2523"/><path d="M133.0 128.0 L144.3 149.2 L150.9 172.3" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="153.9" cy="173.3" rx="8.5" ry="6" fill="#2a2523"/><path d="M51.0 116 C61.0 104 83.0 110 81.0 130" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/><g transform="translate(137.0 96)"><path d="M-24 2 C-8 8 10 8 24 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><circle cx="24" cy="4" r="3.2" fill="none" stroke="#fff" stroke-width="2.4"/><g transform="rotate(0)"> <path d="M-36 -62 C-44 -58 -46 -50 -42 -44 C-36 -48 -32 -54 -30 -60 Z" fill="#2a2523"/> <circle cx="-6" cy="-40" r="34" fill="#2a2523"/> <ellipse cx="38" cy="-32" rx="28" ry="23" fill="#2a2523"/> <path d="M-4 -74 C-6 -84 4 -90 14 -86 C6 -84 2 -80 2 -72 Z" fill="#2a2523"/> <g  transform="rotate(18 -10 -62)"> <path d="M-12 -68 C-38 -62 -52 -30 -48 -6 C-46 10 -30 16 -20 8 C-10 0 -4 -30 -6 -60 Z" fill="#2a2523"/> <path d="M-6 -56 C-4 -30 -8 -6 -18 4 C-26 10 -36 9 -42 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/> </g> <path d="M13 -48 L17 -39 M25 -50 L29 -41" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.8"/> </g></g></g></g><g data-f="2" style="display:none"><g transform="rotate(0 100 120)"><g transform="rotate(30 52.0 102)"><path d="M52.0 102 C34.0 94 28.0 78 34.0 66" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round"/></g><path d="M78.0 122.0 L95.8 138.1 L92.9 161.9" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="95.9" cy="162.9" rx="8.5" ry="6" fill="#2a2523"/><path d="M122.0 120.0 L107.2 138.9 L117.0 160.8" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="120.0" cy="161.8" rx="8.5" ry="6" fill="#2a2523"/><path d="M48.0 114 C48.0 90 78.0 86 95.0 88 C122.0 88 144.0 78 146.0 98 C148.0 118 136.0 134 116.0 136 L68.0 140 C52.0 140 48.0 130 48.0 114 Z" fill="#2a2523"/><path d="M72.0 124.0 L86.8 142.9 L82.6 166.5" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="85.6" cy="167.5" rx="8.5" ry="6" fill="#2a2523"/><path d="M126.0 122.0 L115.5 143.6 L127.1 164.6" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="130.1" cy="165.6" rx="8.5" ry="6" fill="#2a2523"/><path d="M58.0 110 C68.0 98 90.0 104 88.0 124" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/><g transform="translate(130.0 90)"><path d="M-24 2 C-8 8 10 8 24 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><circle cx="24" cy="4" r="3.2" fill="none" stroke="#fff" stroke-width="2.4"/><g transform="rotate(0)"> <path d="M-36 -62 C-44 -58 -46 -50 -42 -44 C-36 -48 -32 -54 -30 -60 Z" fill="#2a2523"/> <circle cx="-6" cy="-40" r="34" fill="#2a2523"/> <ellipse cx="38" cy="-32" rx="28" ry="23" fill="#2a2523"/> <path d="M-4 -74 C-6 -84 4 -90 14 -86 C6 -84 2 -80 2 -72 Z" fill="#2a2523"/> <g  transform="rotate(34 -10 -62)"> <path d="M-12 -68 C-38 -62 -52 -30 -48 -6 C-46 10 -30 16 -20 8 C-10 0 -4 -30 -6 -60 Z" fill="#2a2523"/> <path d="M-6 -56 C-4 -30 -8 -6 -18 4 C-26 10 -36 9 -42 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/> </g> <path d="M13 -48 L17 -39 M25 -50 L29 -41" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.8"/> </g></g></g></g><g data-f="3" style="display:none"><g transform="rotate(-4 100 120)"><g transform="rotate(20 46.0 106)"><path d="M46.0 106 C28.0 98 22.0 82 28.0 70" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round"/></g><path d="M72.0 126.0 L75.3 149.8 L82.8 172.6" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="85.8" cy="173.6" rx="8.5" ry="6" fill="#2a2523"/><path d="M128.0 124.0 L144.1 141.8 L140.7 165.6" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="143.7" cy="166.6" rx="8.5" ry="6" fill="#2a2523"/><path d="M42.0 118 C42.0 94 72.0 90 95.0 92 C128.0 92 150.0 82 152.0 102 C154.0 122 142.0 138 122.0 140 L62.0 144 C46.0 144 42.0 134 42.0 118 Z" fill="#2a2523"/><path d="M66.0 128.0 L63.5 151.9 L69.3 175.2" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="72.3" cy="176.2" rx="8.5" ry="6" fill="#2a2523"/><path d="M132.0 126.0 L144.0 146.8 L139.8 170.4" stroke="#2a2523" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="142.8" cy="171.4" rx="8.5" ry="6" fill="#2a2523"/><path d="M52.0 114 C62.0 102 84.0 108 82.0 128" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/><g transform="translate(136.0 94)"><path d="M-24 2 C-8 8 10 8 24 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><circle cx="24" cy="4" r="3.2" fill="none" stroke="#fff" stroke-width="2.4"/><g transform="rotate(0)"> <path d="M-36 -62 C-44 -58 -46 -50 -42 -44 C-36 -48 -32 -54 -30 -60 Z" fill="#2a2523"/> <circle cx="-6" cy="-40" r="34" fill="#2a2523"/> <ellipse cx="38" cy="-32" rx="28" ry="23" fill="#2a2523"/> <path d="M-4 -74 C-6 -84 4 -90 14 -86 C6 -84 2 -80 2 -72 Z" fill="#2a2523"/> <g  transform="rotate(24 -10 -62)"> <path d="M-12 -68 C-38 -62 -52 -30 -48 -6 C-46 10 -30 16 -20 8 C-10 0 -4 -30 -6 -60 Z" fill="#2a2523"/> <path d="M-6 -56 C-4 -30 -8 -6 -18 4 C-26 10 -36 9 -42 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/> </g> <path d="M13 -48 L17 -39 M25 -50 L29 -41" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.8"/> </g></g></g></g></g> <g data-p="sit" style="display:none" transform="translate(-16 -16)"><ellipse data-q="sshadow" cx="104" cy="188" rx="64" ry="5" fill="#e8ddd2"/> <g data-q="stail"><path d="M64 172 C40 172 28 150 36 128 C38 122 44 120 48 124" stroke="#2a2523" stroke-width="15" fill="none" stroke-linecap="round"/></g> <path d="M98 96 C76 124 58 154 60 178 C61 186 66 188 74 188 L146 188 C152 188 156 184 152 176 C150 150 150 124 142 100 Z" fill="#2a2523"/> <circle cx="70" cy="183" r="9" fill="#2a2523"/><ellipse cx="152" cy="181" rx="12" ry="8" fill="#2a2523"/> <path d="M88 160 C96 142 124 140 128 160 C131 174 122 184 108 186" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/> <path d="M140 132 L140 178" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/> <g transform="translate(120 100)"><g data-q="shead"><path d="M-24 2 C-8 8 10 8 24 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><circle cx="24" cy="4" r="3.2" fill="none" stroke="#fff" stroke-width="2.4"/><g transform="rotate(0)"> <path d="M-36 -62 C-44 -58 -46 -50 -42 -44 C-36 -48 -32 -54 -30 -60 Z" fill="#2a2523"/> <circle cx="-6" cy="-40" r="34" fill="#2a2523"/> <ellipse cx="38" cy="-32" rx="28" ry="23" fill="#2a2523"/> <path d="M-4 -74 C-6 -84 4 -90 14 -86 C6 -84 2 -80 2 -72 Z" fill="#2a2523"/> <g  transform="rotate(0 -10 -62)"> <path d="M-12 -68 C-38 -62 -52 -30 -48 -6 C-46 10 -30 16 -20 8 C-10 0 -4 -30 -6 -60 Z" fill="#2a2523"/> <path d="M-6 -56 C-4 -30 -8 -6 -18 4 C-26 10 -36 9 -42 2" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/> </g> <g data-q="e-open" opacity="1"><path d="M13 -48 L17 -39 M25 -50 L29 -41" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.8"/></g><g data-q="e-happy" opacity="0"><path d="M11 -40 Q15 -46 19 -40 M23 -42 Q27 -48 31 -42" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/></g><g data-q="e-closed" opacity="0"><path d="M11 -43 Q15 -38 19 -43 M23 -45 Q27 -40 31 -45" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.2"/></g> </g><path data-q="smile" opacity="0" d="M36 -20 Q42 -15 48 -20" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/></g></g></g> </g> </svg>`;
  const S = 0.6;                // escala do Elísio em relação às letras (54px)
  const bz = x => { let lo=0, hi=1, t=.5; for (let i=0;i<20;i++){ t=(lo+hi)/2; const u=1-t, X=3*u*u*t*.333+3*u*t*t*.667+t*t*t; if (X<x) lo=t; else hi=t } const u=1-t; return 3*u*t*t+t*t*t };
  class ElisioVerso extends HTMLElement {
    connectedCallback() {
      if (this._on) return; this._on = true;
      this.style.display = "contents";
      this.innerHTML = SVG;
      const q = n => this.querySelector(`[data-p="${n}"]`);
      Object.assign(this, {svgEl:this.querySelector("svg"), arc:q("arc"), tp:q("tp"), dog:q("dog"), run:q("run"), sit:q("sit"), leash:q("leash"), frames:[...q("run").children]});
      this.sec = this.closest("section") || this;
      if (matchMedia("(max-width: 600px)").matches) { this.mobileScene(); return; }
      this.last = null; this.idle = 0; this.mode = "";
      const req = () => { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.up(); }); };
      window.addEventListener("scroll", req, {passive:true}); document.addEventListener("scroll", req, {passive:true, capture:true});
      addEventListener("resize", req); addEventListener("touchmove", req, {passive:true});
      const loop = () => { this.loopId=0; if (!this.vis) return; this.up(); this.loopId=requestAnimationFrame(loop); };
      new IntersectionObserver(es => { this.vis = es[0].isIntersecting; if (this.vis && !this.loopId) this.loopId=requestAnimationFrame(loop); }).observe(this.sec);
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => this.up());
      const t = new URLSearchParams(location.search).get("elisio_p"); if (t !== null) this.fixed = +t;
      this.up();
    }

    mobileScene() {
      const svg=this.svgEl, ns="http://www.w3.org/2000/svg";
      const make=(tag,attrs={})=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e;};
      svg.setAttribute("viewBox","0 0 720 260");
      svg.style.width="100%";svg.style.marginLeft="0";svg.style.display="block";
      svg.setAttribute("role","img");svg.setAttribute("aria-label","Não temas, porque eu sou contigo. Isaías 41:10");svg.removeAttribute("aria-hidden");
      const scene=make("g"), letters=make("g");
      svg.replaceChildren(scene);scene.append(letters,this.leash,this.dog);
      const quote="Não temas, porque eu sou contigo. ", ref="Isaías 41:10";
      const ctx=document.createElement("canvas").getContext("2d");
      const font=()=>{if(ctx)ctx.font='500 38px "Host Grotesk", system-ui, sans-serif';};
      let total=0, lastX=null, idleTimer=0, raf=0, lastFrame=-1;
      const y=x=>150+23*Math.sin(x/150-.65);
      const renderLetters=()=>{
        letters.replaceChildren();font();let x=0;
        for(const [str,isRef] of [[quote,false],[ref,true]])for(const char of str){
          const w=ctx?ctx.measureText(char).width:19;
          if(char!==" "){const g=make("text",{x:x,y:y(x),transform:"rotate("+ (Math.atan(23/150*Math.cos(x/150-.65))*180/Math.PI).toFixed(2)+" "+x+" "+y(x)+")","font-size":38});if(isRef)g.setAttribute("class","ref");g.textContent=char;letters.appendChild(g);}
          x+=w;
        }
        total=x;const end=x+10, dogX=x+88, footY=y(dogX);
        this.dog.setAttribute("transform","translate("+dogX+" "+footY+") scale(.6) translate(-100 -172)");
        this.leash.setAttribute("d","M"+end+" "+(y(end)-12)+" Q"+(end+34)+" "+(y(end)+2)+" "+(dogX+10)+" "+(footY-44));
      };
      const sit=()=>{this.run.style.display="none";this.sit.style.display="";lastFrame=-1;};
      const update=()=>{
        raf=0;const r=this.sec.getBoundingClientRect(),vh=window.visualViewport?.height||innerHeight||800;
        const p=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));
        const start=-Math.max(40,total-450), end=750;
        const x=start+(end-start)*p;
        scene.setAttribute("transform","translate("+x.toFixed(2)+" 0)");
        if(lastX!==null&&Math.abs(x-lastX)>.15&&p>0&&p<1){
          const frame=((Math.floor(x/25)%this.frames.length)+this.frames.length)%this.frames.length;
          if(frame!==lastFrame){this.frames.forEach((g,i)=>g.style.display=i===frame?"":"none");lastFrame=frame;}
          this.run.style.display="";this.sit.style.display="none";
          clearTimeout(idleTimer);idleTimer=setTimeout(sit,170);
        }else if(lastX===null||p===0||p===1)sit();
        lastX=x;
      };
      const req=()=>{if(!raf)raf=requestAnimationFrame(update);};
      renderLetters();sit();update();
      window.addEventListener("scroll",req,{passive:true});window.addEventListener("resize",req,{passive:true});
      document.addEventListener("scroll",req,{passive:true,capture:true});
      if(window.visualViewport){visualViewport.addEventListener("scroll",req,{passive:true});visualViewport.addEventListener("resize",req,{passive:true});}
      if(document.fonts)document.fonts.ready.then(()=>{renderLetters();req();});
    }
    pre() {   // a curva ganhou um trecho antes do começo (fora da tela), para o startOffset nunca ficar negativo (o Safari do iPhone se perde com valor negativo)
      if (this._pre === undefined) { const q = document.createElementNS("http://www.w3.org/2000/svg", "path"); q.setAttribute("d", "M-1500 200S-340 140 -60 250"); this.svgEl.appendChild(q); this._pre = q.getTotalLength(); q.remove(); }
      return this._pre;
    }
    pt(d) {
      d += this.pre();   // ponto e ângulo na curva (estende em linha reta depois do fim)
      const L = this.arc.getTotalLength(), a = this.arc.getPointAtLength(Math.min(L, Math.max(0, d - 2))), b = this.arc.getPointAtLength(Math.min(L, Math.max(0, d + 2)));
      let ang = Math.atan2(b.y - a.y, b.x - a.x); const p = this.arc.getPointAtLength(Math.min(L, Math.max(0, d)));
      if (d > L) return {x: p.x + Math.cos(ang)*(d-L), y: p.y + Math.sin(ang)*(d-L), a: ang};
      return {x: p.x, y: p.y, a: ang};
    }
    up() {
      const now = performance.now();
      let p;
      if (this.fixed !== undefined) p = this.fixed;
      else { const r = this.sec.getBoundingClientRect(), vh = innerHeight || document.documentElement.clientHeight; p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))); }
      const br0=this.svgEl.getBoundingClientRect(); if (!br0.width) return; const measured=this.tp.getComputedTextLength(); const T=measured>0?measured:(this.lastTextLength||680); if(measured>0)this.lastTextLength=measured;
      // p=0: frase já quase toda na tela e o Elísio sentado no fim dela; rolando, ele corre e leva a frase para fora pela direita
      const br = this.svgEl.getBoundingClientRect(), vw = innerWidth || document.documentElement.clientWidth, k = 1440 / (br.width || 1440);
      const visL = Math.max(0, -br.left * k), visR = Math.min(1440, (vw - br.left) * k);
      // a frase começa mais para trás: 30% do tamanho dela no celular, 20% no computador
      const mob = vw <= 600, s0 = Math.min(visL + 90, visR - T - 150) - (mob ? .3 : .2) * T;
      // a frase inteira e o Elísio saem pela borda direita antes de a seção sair da tela
      const start = s0 + (visR - s0 + 300) * bz(Math.min(1, Math.max(0, mob ? (p - .08) / .84 : (p - .3) / .42)))   // no celular o trajeto se espalha pela passagem inteira da seção: metade da velocidade por pixel rolado;
      const offset=(start + this.pre()).toFixed(1); this.tp.setAttribute("startOffset", offset); if (mob) { this.tp.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href","#elisio-arc"); }
      const end = start + T + 10, dd = end + 62;
      const P = this.pt(dd), deg = P.a * 180 / Math.PI;
      // movendo ou parado?
      if (this.last !== null && Math.abs(start - this.last) > .3) this.idle = now; this.last = start;
      const moving = now - this.idle < 220 && this.fixed === undefined || (this.fixed !== undefined && p > .3);
      if (moving) {
        const k = ((Math.floor(start / 26) % 4) + 4) % 4;   // nunca negativo: com índice negativo nenhum quadro aparecia e o Elísio sumia
        this.frames.forEach((g, i) => g.style.display = i === k ? "" : "none");
      }
      this.run.style.display = moving ? "" : "none"; this.sit.style.display = moving ? "none" : "";
      // pés do Elísio sobre a curva
      const fx = 100, fy = moving ? 172 : 172;
      this.dog.setAttribute("transform", `translate(${P.x.toFixed(1)} ${P.y.toFixed(1)}) rotate(${(moving ? deg : deg*.5).toFixed(1)}) scale(${S}) translate(${-fx} ${-fy})`);
      // guia: do fim da frase até a coleira
      const c = moving ? {x:136, y:100} : {x:104+16-16, y:104-16};
      const cr = Math.cos(P.a*(moving?1:.5)), sr = Math.sin(P.a*(moving?1:.5));
      const lx = (c.x - fx) * S, ly = (c.y - fy) * S;
      const cx = P.x + lx*cr - ly*sr, cy = P.y + lx*sr + ly*cr;
      const E = this.pt(end), ex = E.x - Math.sin(E.a)*-14, ey = E.y - Math.cos(E.a)*14;
      const mx = (ex + cx)/2, my = (ey + cy)/2 + (moving ? -4 : 4);
      this.leash.setAttribute("d", `M${ex.toFixed(1)} ${ey.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}`);
    }
  }
  if (!customElements.get("elisio-verso")) customElements.define("elisio-verso", ElisioVerso);
})();
