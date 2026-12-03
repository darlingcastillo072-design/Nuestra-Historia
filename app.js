let currentLang = "es";
let activeStoryKey = "main";
let currentLineIndex = 0;

const uiText = {
  es: {
    subtitle: "7 de septiembre – 25 de noviembre, 2026",
    title: "Nuestra Historia",
    desc: "Nuestros momentos favoritos, las risas en Higüey y cada pequeño detalle que convirtió días normales en recuerdos inolvidables.",
    startMain: "Iniciar Nuestra Historia",
    openSide: "Historias Aparte / Días Randoms",
    sidePanelTitle: "Historias Aparte",
    r01Tag: "Día Random 01",
    r01Name: "Tarde tranquila, el Camry 2010 y Wendy's",
    r01Desc: "Después de la escuela, la visita de Steysy y Esterling, y una salida en paz.",
    r02Tag: "Día Random 02",
    r02Name: "Próximamente...",
    r02Desc: "Espacio reservado para el próximo recuerdo suelto.",
    menuBtn: "Menú",
    hint: "Clic o Barra espaciadora para continuar",
    prev: "Anterior",
    restart: "Reiniciar",
    next: "Siguiente",
    finish: "Volver al menú"
  },
  en: {
    subtitle: "September 7 – November 25, 2026",
    title: "Our Story",
    desc: "Our favorite moments, the laughs in Higüey, and every little detail that turned ordinary days into unforgettable memories.",
    startMain: "Start Our Story",
    openSide: "Side Stories / Random Days",
    sidePanelTitle: "Side Stories",
    r01Tag: "Random Day 01",
    r01Name: "Quiet afternoon, the 2010 Camry & Wendy's",
    r01Desc: "After school, Steysy and Esterling stopping by, and a peaceful evening out.",
    r02Tag: "Random Day 02",
    r02Name: "Coming soon...",
    r02Desc: "Reserved space for the next standalone memory.",
    menuBtn: "Menu",
    hint: "Click or press Spacebar to continue",
    prev: "Previous",
    restart: "Restart",
    next: "Next",
    finish: "Back to Menu"
  }
};

/* GENERADOR DE SPRITES SVG */
const charactersSVG = {
  me: {
    name: { es: "Tú", en: "You" },
    svg: `
      <svg viewBox="0 0 340 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="meSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#d59868" />
            <stop offset="55%" stop-color="#be7e4e" />
            <stop offset="100%" stop-color="#985d34" />
          </linearGradient>
          <linearGradient id="meSkinSh" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#8b522b" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#8b522b" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="meHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#262220" />
            <stop offset="60%" stop-color="#131010" />
            <stop offset="100%" stop-color="#070606" />
          </linearGradient>
          <radialGradient id="meAmberIris" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#ffd257" />
            <stop offset="48%" stop-color="#d98a1c" />
            <stop offset="86%" stop-color="#8c4e07" />
            <stop offset="100%" stop-color="#472402" />
          </radialGradient>
          <linearGradient id="mePolo" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1c1f26" />
            <stop offset="100%" stop-color="#0b0d12" />
          </linearGradient>
          <radialGradient id="meBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e06d6d" stop-opacity="0.65" />
            <stop offset="100%" stop-color="#e06d6d" stop-opacity="0" />
          </radialGradient>
          <clipPath id="meLeftEye"><ellipse cx="145" cy="148" rx="14.5" ry="11" /></clipPath>
          <clipPath id="meRightEye"><ellipse cx="195" cy="148" rx="14.5" ry="11" /></clipPath>
        </defs>
        <g class="char-breathe">
          <path d="M104 248 C84 282, 80 332, 87 394 L118 394 C115 344, 118 304, 128 274 Z" fill="url(#meSkin)" />
          <path d="M236 248 C256 282, 260 332, 253 394 L222 394 C225 344, 222 304, 212 274 Z" fill="url(#meSkin)" />
          <path d="M150 184 L190 184 L195 238 L145 238 Z" fill="url(#meSkin)" />
          <path d="M148 185 L192 185 L190 210 C177 215, 163 215, 150 210 Z" fill="url(#meSkinSh)" />
          <path d="M104 248 C112 224, 132 216, 150 214 L190 214 C208 216, 228 224, 236 248 L228 460 L112 460 Z" fill="url(#mePolo)" />
          <path d="M148 214 L170 238 L192 214" fill="none" stroke="#c6a85a" stroke-width="2" stroke-opacity="0.7" />
          <ellipse cx="117" cy="150" rx="8.5" ry="15" fill="url(#meSkin)" />
          <ellipse cx="223" cy="150" rx="8.5" ry="15" fill="url(#meSkin)" />
          <path d="M121 124 C121 82, 142 64, 170 64 C198 64, 219 82, 219 124 C219 158, 206 180, 183 191 Q170 198 157 191 C134 180, 121 158, 121 124 Z" fill="url(#meSkin)" />
          <g class="blush-group">
            <ellipse cx="138" cy="164" rx="13" ry="7" fill="url(#meBlush)" />
            <ellipse cx="202" cy="164" rx="13" ry="7" fill="url(#meBlush)" />
          </g>
          <ellipse cx="145" cy="148" rx="14.5" ry="11" fill="#fffdf8" />
          <g clip-path="url(#meLeftEye)">
            <circle cx="145" cy="148" r="10.2" fill="url(#meAmberIris)" />
            <circle cx="145" cy="148" r="4.6" fill="#171005" />
            <circle cx="141.5" cy="144.5" r="2.6" fill="#ffffff" opacity="0.95" />
          </g>
          <path d="M130 147 Q145 134 160 147" fill="none" stroke="#16110e" stroke-width="2.8" stroke-linecap="round" />
          <path class="eyelid-top" d="M130 147 Q145 135 160 147 L160 135 L130 135 Z" fill="url(#meSkin)" />
          <ellipse cx="195" cy="148" rx="14.5" ry="11" fill="#fffdf8" />
          <g clip-path="url(#meRightEye)">
            <circle cx="195" cy="148" r="10.2" fill="url(#meAmberIris)" />
            <circle cx="195" cy="148" r="4.6" fill="#171005" />
            <circle cx="191.5" cy="144.5" r="2.6" fill="#ffffff" opacity="0.95" />
          </g>
          <path d="M180 147 Q195 134 210 147" fill="none" stroke="#16110e" stroke-width="2.8" stroke-linecap="round" />
          <path class="eyelid-top" d="M180 147 Q195 135 210 147 L210 135 L180 135 Z" fill="url(#meSkin)" />
          <path class="brow-left" d="M129 129 Q145 122 159 128" fill="none" stroke="#15110f" stroke-width="3.6" stroke-linecap="round" />
          <path class="brow-right" d="M181 128 Q195 122 211 129" fill="none" stroke="#15110f" stroke-width="3.6" stroke-linecap="round" />
          <path d="M170 144 L167 161 Q171 164 175 161" fill="none" stroke="#854b24" stroke-width="2.2" stroke-linecap="round" />
          <path class="mouth-path" d="M158 178 Q170 184 182 178" fill="none" stroke="#7d3b2c" stroke-width="2.8" stroke-linecap="round" />
          <path d="M120 124 C118 82, 140 58, 170 58 C200 58, 222 82, 220 124 C214 104, 202 95, 186 94 L170 109 L154 94 C138 95, 126 104, 120 124 Z" fill="url(#meHair)" />
          <circle cx="136" cy="76" r="11" fill="url(#meHair)" />
          <circle cx="155" cy="67" r="12" fill="url(#meHair)" />
          <circle cx="175" cy="66" r="12" fill="url(#meHair)" />
          <circle cx="195" cy="73" r="11" fill="url(#meHair)" />
        </g>
      </svg>
    `
  },
  nammi: {
    name: { es: "Nammigris", en: "Nammigris" },
    svg: `
      <svg viewBox="0 0 340 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nammiSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffe7d6" />
            <stop offset="58%" stop-color="#f5cdb2" />
            <stop offset="100%" stop-color="#dfb091" />
          </linearGradient>
          <linearGradient id="nammiBlonde" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f7dc88" />
            <stop offset="55%" stop-color="#e3b84b" />
            <stop offset="100%" stop-color="#b88823" />
          </linearGradient>
          <radialGradient id="nammiGreen" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#b7f7aa" />
            <stop offset="48%" stop-color="#42b561" />
            <stop offset="86%" stop-color="#1f7339" />
            <stop offset="100%" stop-color="#10401f" />
          </radialGradient>
          <linearGradient id="nammiTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#26344f" />
            <stop offset="100%" stop-color="#111827" />
          </linearGradient>
          <radialGradient id="nammiBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f07d87" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#f07d87" stop-opacity="0" />
          </radialGradient>
          <clipPath id="nammiLeftEye"><ellipse cx="146" cy="152" rx="14.5" ry="11.5" /></clipPath>
          <clipPath id="nammiRightEye"><ellipse cx="194" cy="152" rx="14.5" ry="11.5" /></clipPath>
        </defs>
        <g class="char-breathe" transform="translate(170, 460) scale(0.94) translate(-170, -460)">
          <path d="M114 116 C112 72, 138 52, 170 52 C202 52, 228 72, 226 116 C234 176, 232 246, 218 294 L122 294 C108 246, 106 176, 114 116 Z" fill="url(#nammiBlonde)" />
          <path d="M122 258 C106 288, 102 334, 109 392 L131 392 C128 346, 130 308, 137 280 Z" fill="url(#nammiSkin)" />
          <path d="M218 258 C234 288, 238 334, 231 392 L209 392 C212 346, 210 308, 203 280 Z" fill="url(#nammiSkin)" />
          <path d="M155 190 L185 190 L189 240 L151 240 Z" fill="url(#nammiSkin)" />
          <path d="M122 258 C128 236, 141 228, 155 226 L185 226 C199 228, 212 236, 218 258 L212 460 L128 460 Z" fill="url(#nammiTop)" />
          <path d="M153 226 Q170 250 187 226" fill="none" stroke="#c6a85a" stroke-width="2" stroke-opacity="0.7" />
          <ellipse cx="122" cy="154" rx="7.5" ry="13.5" fill="url(#nammiSkin)" />
          <ellipse cx="218" cy="154" rx="7.5" ry="13.5" fill="url(#nammiSkin)" />
          <path d="M125 128 C125 88, 145 70, 170 70 C195 70, 215 88, 215 128 C215 160, 202 182, 181 193 Q170 199 159 193 C138 182, 125 160, 125 128 Z" fill="url(#nammiSkin)" />
          <g class="blush-group">
            <ellipse cx="140" cy="166" rx="13.5" ry="7.5" fill="url(#nammiBlush)" />
            <ellipse cx="200" cy="166" rx="13.5" ry="7.5" fill="url(#nammiBlush)" />
          </g>
          <ellipse cx="146" cy="152" rx="14.5" ry="11.5" fill="#ffffff" />
          <g clip-path="url(#nammiLeftEye)">
            <circle cx="146" cy="152" r="10.5" fill="url(#nammiGreen)" />
            <circle cx="146" cy="152" r="4.8" fill="#122116" />
            <circle cx="142.5" cy="148" r="2.7" fill="#ffffff" opacity="0.96" />
          </g>
          <path d="M131 151 Q146 138 161 151" fill="none" stroke="#2c1d14" stroke-width="2.7" stroke-linecap="round" />
          <path class="eyelid-top" d="M131 151 Q146 139 161 151 L161 138 L131 138 Z" fill="url(#nammiSkin)" />
          <ellipse cx="194" cy="152" rx="14.5" ry="11.5" fill="#ffffff" />
          <g clip-path="url(#nammiRightEye)">
            <circle cx="194" cy="152" r="10.5" fill="url(#nammiGreen)" />
            <circle cx="194" cy="152" r="4.8" fill="#122116" />
            <circle cx="190.5" cy="148" r="2.7" fill="#ffffff" opacity="0.96" />
          </g>
          <path d="M179 151 Q194 138 209 151" fill="none" stroke="#2c1d14" stroke-width="2.7" stroke-linecap="round" />
          <path class="eyelid-top" d="M179 151 Q194 139 209 151 L209 138 L179 138 Z" fill="url(#nammiSkin)" />
          <path class="brow-left" d="M132 134 Q146 128 159 133" fill="none" stroke="#8f6716" stroke-width="3.2" stroke-linecap="round" />
          <path class="brow-right" d="M181 133 Q194 128 208 134" fill="none" stroke="#8f6716" stroke-width="3.2" stroke-linecap="round" />
          <path d="M170 150 L168 164 Q171 167 174 164" fill="none" stroke="#c78e6d" stroke-width="2.1" stroke-linecap="round" />
          <path class="mouth-path" d="M158 179 Q170 186 182 179" fill="none" stroke="#b5545c" stroke-width="2.8" stroke-linecap="round" />
          <path d="M122 126 C120 82, 142 58, 170 58 C198 58, 220 82, 218 126 C212 106, 200 96, 185 95 L170 110 L155 95 C140 96, 128 106, 122 126 Z" fill="url(#nammiBlonde)" />
          <path d="M123 116 C116 144, 118 186, 127 224 C132 198, 131 160, 130 124 Z" fill="url(#nammiBlonde)" />
          <path d="M217 116 C224 144, 222 186, 213 224 C208 198, 209 160, 210 124 Z" fill="url(#nammiBlonde)" />
        </g>
      </svg>
    `
  },
  mom: {
    name: { es: "Madre", en: "Mom" },
    svg: `
      <svg viewBox="0 0 340 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="momSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#d59868" />
            <stop offset="55%" stop-color="#be7e4e" />
            <stop offset="100%" stop-color="#985d34" />
          </linearGradient>
          <linearGradient id="momHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6e4429" />
            <stop offset="55%" stop-color="#4c2c18" />
            <stop offset="100%" stop-color="#2c170b" />
          </linearGradient>
          <radialGradient id="momIris" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#8f582c" />
            <stop offset="55%" stop-color="#542e12" />
            <stop offset="100%" stop-color="#241205" />
          </radialGradient>
          <linearGradient id="momTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#253149" />
            <stop offset="100%" stop-color="#111827" />
          </linearGradient>
          <clipPath id="momLeftEye"><ellipse cx="147" cy="152" rx="14.5" ry="11" /></clipPath>
          <clipPath id="momRightEye"><ellipse cx="193" cy="152" rx="14.5" ry="11" /></clipPath>
        </defs>
        <g class="char-breathe" transform="translate(170, 460) scale(0.945) translate(-170, -460)">
          <path d="M116 118 C114 76, 140 56, 170 56 C200 56, 226 76, 224 118 C228 148, 224 176, 214 194 L126 194 C116 176, 112 148, 116 118 Z" fill="url(#momHair)" />
          <path d="M110 256 C90 288, 86 336, 94 394 L125 394 C121 346, 124 306, 133 278 Z" fill="url(#momSkin)" />
          <path d="M230 256 C250 288, 254 336, 246 394 L215 394 C219 346, 216 306, 207 278 Z" fill="url(#momSkin)" />
          <path d="M152 190 L188 190 L193 242 L147 242 Z" fill="url(#momSkin)" />
          <path d="M110 256 C116 234, 135 226, 152 224 L188 224 C205 226, 224 234, 230 256 C236 292, 234 338, 227 378 C224 396, 221 428, 219 460 L121 460 C119 428, 116 396, 113 378 C106 338, 104 292, 110 256 Z" fill="url(#momTop)" />
          <ellipse cx="119" cy="154" rx="7.5" ry="14" fill="url(#momSkin)" />
          <ellipse cx="221" cy="154" rx="7.5" ry="14" fill="url(#momSkin)" />
          <path d="M121 128 C121 88, 143 70, 170 70 C197 70, 219 88, 219 128 C219 162, 204 183, 182 193 Q170 199 158 193 C136 183, 121 162, 121 128 Z" fill="url(#momSkin)" />
          <ellipse cx="147" cy="152" rx="14.5" ry="11" fill="#fffdf8" />
          <g clip-path="url(#momLeftEye)">
            <circle cx="147" cy="152" r="10.2" fill="url(#momIris)" />
            <circle cx="147" cy="152" r="4.8" fill="#140c06" />
            <circle cx="143.5" cy="148.5" r="2.6" fill="#ffffff" opacity="0.92" />
          </g>
          <path class="eyelid-top" d="M132 151 Q147 139 162 151 L162 139 L132 139 Z" fill="url(#momSkin)" />
          <ellipse cx="193" cy="152" rx="14.5" ry="11" fill="#fffdf8" />
          <g clip-path="url(#momRightEye)">
            <circle cx="193" cy="152" r="10.2" fill="url(#momIris)" />
            <circle cx="193" cy="152" r="4.8" fill="#140c06" />
            <circle cx="189.5" cy="148.5" r="2.6" fill="#ffffff" opacity="0.92" />
          </g>
          <path class="eyelid-top" d="M178 151 Q193 139 208 151 L208 139 L178 139 Z" fill="url(#momSkin)" />
          <path class="brow-left" d="M133 134 Q147 128 160 133" fill="none" stroke="#2c170b" stroke-width="3.4" stroke-linecap="round" />
          <path class="brow-right" d="M180 133 Q193 128 207 134" fill="none" stroke="#2c170b" stroke-width="3.4" stroke-linecap="round" />
          <path d="M170 150 L168 164 Q171 167 174 164" fill="none" stroke="#854b24" stroke-width="2.2" stroke-linecap="round" />
          <path class="mouth-path" d="M158 179 Q170 185 182 179" fill="none" stroke="#7d3b2c" stroke-width="2.8" stroke-linecap="round" />
          <path d="M121 126 C119 82, 142 60, 170 60 C198 60, 221 82, 219 126 C213 108, 201 98, 186 96 L170 112 L154 96 C139 98, 127 108, 121 126 Z" fill="url(#momHair)" />
        </g>
      </svg>
    `
  },
  dad: {
    name: { es: "Padre", en: "Dad" },
    svg: `
      <svg viewBox="0 0 340 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dadSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#d59868" />
            <stop offset="55%" stop-color="#be7e4e" />
            <stop offset="100%" stop-color="#985d34" />
          </linearGradient>
          <linearGradient id="dadHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#262322" />
            <stop offset="100%" stop-color="#080707" />
          </linearGradient>
          <radialGradient id="dadGreen" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#a8e89e" />
            <stop offset="48%" stop-color="#3fa65b" />
            <stop offset="100%" stop-color="#103d1e" />
          </radialGradient>
          <linearGradient id="dadShirt" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1f2937" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <clipPath id="dadLeftEye"><ellipse cx="144" cy="148" rx="14.5" ry="10.5" /></clipPath>
          <clipPath id="dadRightEye"><ellipse cx="196" cy="148" rx="14.5" ry="10.5" /></clipPath>
        </defs>
        <g class="char-breathe" transform="translate(170, 460) scale(1.01) translate(-170, -460)">
          <path d="M98 250 C76 286, 72 340, 80 406 L114 406 C110 350, 114 306, 124 276 Z" fill="url(#dadSkin)" />
          <path d="M242 250 C264 286, 268 340, 260 406 L226 406 C230 350, 226 306, 216 276 Z" fill="url(#dadSkin)" />
          <path d="M148 186 L192 186 L198 242 L142 242 Z" fill="url(#dadSkin)" />
          <path d="M98 250 C106 226, 128 218, 148 216 L192 216 C212 218, 234 226, 242 250 C248 286, 246 332, 238 375 C235 392, 232 425, 230 460 L110 460 C108 425, 105 392, 102 375 C94 332, 92 286, 98 250 Z" fill="url(#dadShirt)" />
          <path d="M114 362 C148 378, 192 378, 226 362" fill="none" stroke="rgba(0,0,0,0.28)" stroke-width="3" stroke-linecap="round" />
          <ellipse cx="115" cy="150" rx="9" ry="15.5" fill="url(#dadSkin)" />
          <ellipse cx="225" cy="150" rx="9" ry="15.5" fill="url(#dadSkin)" />
          <path d="M120 124 C120 82, 142 66, 170 66 C198 66, 220 82, 220 124 C220 158, 207 180, 184 191 Q170 198 156 191 C133 180, 120 158, 120 124 Z" fill="url(#dadSkin)" />
          <ellipse cx="144" cy="148" rx="14.5" ry="10.5" fill="#fffdf8" />
          <g clip-path="url(#dadLeftEye)">
            <circle cx="144" cy="148" r="10" fill="url(#dadGreen)" />
            <circle cx="144" cy="148" r="4.6" fill="#112116" />
          </g>
          <path class="eyelid-top" d="M129 147 Q144 136 159 147 L159 136 L129 136 Z" fill="url(#dadSkin)" />
          <ellipse cx="196" cy="148" rx="14.5" ry="10.5" fill="#fffdf8" />
          <g clip-path="url(#dadRightEye)">
            <circle cx="196" cy="148" r="10" fill="url(#dadGreen)" />
            <circle cx="196" cy="148" r="4.6" fill="#112116" />
          </g>
          <path class="eyelid-top" d="M181 147 Q196 136 211 147 L211 136 L181 136 Z" fill="url(#dadSkin)" />
          <path class="brow-left" d="M128 130 Q144 123 158 129" fill="none" stroke="#161210" stroke-width="4" stroke-linecap="round" />
          <path class="brow-right" d="M182 129 Q196 123 212 130" fill="none" stroke="#161210" stroke-width="4" stroke-linecap="round" />
          <path d="M170 144 L167 162 Q171 166 176 162" fill="none" stroke="#854b24" stroke-width="2.4" stroke-linecap="round" />
          <path class="mouth-path" d="M156 177 Q170 182 184 177" fill="none" stroke="#6e351e" stroke-width="2.8" stroke-linecap="round" />
          <path d="M148 70 C158 64, 182 64, 192 70 C185 75, 155 75, 148 70 Z" fill="url(#dadHair)" />
        </g>
      </svg>
    `
  },
  steysy: {
    name: { es: "Steysy", en: "Steysy" },
    svg: `
      <svg viewBox="0 0 340 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="steysySkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e8b892" />
            <stop offset="55%" stop-color="#d49e76" />
            <stop offset="100%" stop-color="#b47c55" />
          </linearGradient>
          <linearGradient id="steysyHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2c1f18" />
            <stop offset="100%" stop-color="#0e0907" />
          </linearGradient>
          <radialGradient id="steysyGreen" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#b4f5a8" />
            <stop offset="50%" stop-color="#3ea85a" />
            <stop offset="100%" stop-color="#113d1e" />
          </radialGradient>
          <clipPath id="stLeftEye"><ellipse cx="146" cy="152" rx="14.5" ry="11" /></clipPath>
          <clipPath id="stRightEye"><ellipse cx="194" cy="152" rx="14.5" ry="11" /></clipPath>
        </defs>
        <g class="char-breathe" transform="translate(170, 460) scale(0.92) translate(-170, -460)">
          <path d="M108 116 C104 72, 134 52, 170 52 C206 52, 236 72, 232 116 C242 184, 240 264, 224 316 L116 316 C100 264, 98 184, 108 116 Z" fill="url(#steysyHair)" />
          <path d="M112 256 C94 288, 90 336, 98 394 L126 394 C122 346, 125 306, 134 278 Z" fill="url(#steysySkin)" />
          <path d="M228 256 C246 288, 250 336, 242 394 L214 394 C218 346, 215 306, 206 278 Z" fill="url(#steysySkin)" />
          <path d="M153 190 L187 190 L192 242 L148 242 Z" fill="url(#steysySkin)" />
          <path d="M112 256 C118 234, 136 226, 153 224 L187 224 C204 226, 222 234, 228 256 C234 292, 232 338, 225 378 L218 460 L122 460 L115 378 C108 338, 106 292, 112 256 Z" fill="#2d1f2b" />
          <path d="M122 128 C122 88, 143 70, 170 70 C197 70, 218 88, 218 128 C218 162, 203 183, 181 193 Q170 199 159 193 C137 183, 122 162, 122 128 Z" fill="url(#steysySkin)" />
          <ellipse cx="146" cy="152" rx="14.5" ry="11" fill="#ffffff" />
          <g clip-path="url(#stLeftEye)">
            <circle cx="146" cy="152" r="10.2" fill="url(#steysyGreen)" />
            <circle cx="146" cy="152" r="4.8" fill="#102114" />
          </g>
          <path class="eyelid-top" d="M131 151 Q146 139 161 151 L161 139 L131 139 Z" fill="url(#steysySkin)" />
          <ellipse cx="194" cy="152" rx="14.5" ry="11" fill="#ffffff" />
          <g clip-path="url(#stRightEye)">
            <circle cx="194" cy="152" r="10.2" fill="url(#steysyGreen)" />
            <circle cx="194" cy="152" r="4.8" fill="#102114" />
          </g>
          <path class="eyelid-top" d="M179 151 Q194 139 209 151 L209 139 L179 139 Z" fill="url(#steysySkin)" />
          <path class="brow-left" d="M132 134 Q146 128 159 133" fill="none" stroke="#18100c" stroke-width="3.3" stroke-linecap="round" />
          <path class="brow-right" d="M181 133 Q194 128 208 134" fill="none" stroke="#18100c" stroke-width="3.3" stroke-linecap="round" />
          <path class="mouth-path" d="M158 179 Q170 184 182 179" fill="none" stroke="#8c4242" stroke-width="2.8" stroke-linecap="round" />
          <path d="M121 126 C119 82, 142 60, 170 60 C198 60, 221 82, 219 126 C213 106, 201 96, 186 95 L170 110 L154 95 C139 96, 127 106, 121 126 Z" fill="url(#steysyHair)" />
        </g>
      </svg>
    `
  },
  esterling: {
    name: { es: "Esterling", en: "Esterling" },
    svg: `
      <svg viewBox="0 0 340 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="estSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6e442b" />
            <stop offset="55%" stop-color="#53301c" />
            <stop offset="100%" stop-color="#381e10" />
          </linearGradient>
          <linearGradient id="estHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1c1918" />
            <stop offset="100%" stop-color="#070606" />
          </linearGradient>
          <clipPath id="estLeftEye"><ellipse cx="146" cy="152" rx="14.5" ry="11" /></clipPath>
          <clipPath id="estRightEye"><ellipse cx="194" cy="152" rx="14.5" ry="11" /></clipPath>
        </defs>
        <g class="char-breathe" transform="translate(170, 460) scale(0.95) translate(-170, -460)">
          <path d="M122 258 C108 288, 105 334, 111 392 L131 392 C128 346, 130 308, 137 280 Z" fill="url(#estSkin)" />
          <path d="M218 258 C232 288, 235 334, 229 392 L209 392 C212 346, 210 308, 203 280 Z" fill="url(#estSkin)" />
          <path d="M155 190 L185 190 L189 240 L151 240 Z" fill="url(#estSkin)" />
          <path d="M122 258 C128 236, 141 228, 155 226 L185 226 C199 228, 212 236, 218 258 L212 460 L128 460 Z" fill="#1e222b" />
          <path d="M124 128 C124 88, 144 70, 170 70 C196 70, 216 88, 216 128 C216 160, 203 182, 181 193 Q170 199 159 193 C137 182, 124 160, 124 128 Z" fill="url(#estSkin)" />
          <ellipse cx="146" cy="152" rx="14.5" ry="11" fill="#fffaf5" />
          <g clip-path="url(#estLeftEye)">
            <circle cx="146" cy="152" r="10.2" fill="#2e180a" />
            <circle cx="146" cy="152" r="4.8" fill="#0d0602" />
          </g>
          <path class="eyelid-top" d="M131 151 Q146 139 161 151 L161 139 L131 139 Z" fill="url(#estSkin)" />
          <ellipse cx="194" cy="152" rx="14.5" ry="11" fill="#fffaf5" />
          <g clip-path="url(#estRightEye)">
            <circle cx="194" cy="152" r="10.2" fill="#2e180a" />
            <circle cx="194" cy="152" r="4.8" fill="#0d0602" />
          </g>
          <path class="eyelid-top" d="M179 151 Q194 139 209 151 L209 139 L179 139 Z" fill="url(#estSkin)" />
          <path class="brow-left" d="M132 134 Q146 128 159 133" fill="none" stroke="#120e0c" stroke-width="3.2" stroke-linecap="round" />
          <path class="brow-right" d="M181 133 Q194 128 208 134" fill="none" stroke="#120e0c" stroke-width="3.2" stroke-linecap="round" />
          <path class="mouth-path" d="M158 179 Q170 184 182 179" fill="none" stroke="#3d1b14" stroke-width="2.8" stroke-linecap="round" />
          <path d="M122 126 C120 82, 142 60, 170 60 C198 60, 220 82, 218 126 L216 174 L210 174 L210 116 C202 102, 188 96, 170 96 C152 96, 138 102, 130 116 L130 174 L124 174 Z" fill="url(#estHair)" />
        </g>
      </svg>
    `
  }
};

/* GUIONES BILINGÜES */
const stories = {
  main: [
    {
      chapter: { es: "Cap. 1 · 7 de septiembre, 2026", en: "Ch. 1 · September 7, 2026" },
      location: { es: "Santana, Higüey · Ahora", en: "Santana, Higüey · Present" },
      bg: "bg-phone",
      memory: false,
      prop: {
        label: { es: "Galería · Recuerdo", en: "Gallery · Memory" },
        caption: { es: "Revisando fotos antiguas en el teléfono...", en: "Scrolling through old photos on the phone..." }
      },
      speaker: { es: "Tú", en: "You" },
      activeChar: "me",
      text: {
        es: "Estoy aquí viendo algunas fotos en mi teléfono, pasando despacio por la pantalla...",
        en: "Here I am looking through some photos on my phone, scrolling slowly across the screen..."
      },
      chars: { me: { pos: "pos-center", expr: "thinking" } }
    },
    {
      chapter: { es: "Cap. 1 · 7 de septiembre, 2026", en: "Ch. 1 · September 7, 2026" },
      location: { es: "Santana, Higüey · Ahora", en: "Santana, Higüey · Present" },
      bg: "bg-phone",
      memory: false,
      prop: {
        label: { es: "7 de septiembre, 2026", en: "September 7, 2026" },
        caption: { es: "El primer día que entraste en mi vida.", en: "The very first day you entered my life." }
      },
      speaker: { es: "Tú", en: "You" },
      activeChar: "me",
      text: {
        es: "Recuerdo el primer día que entraste en mi vida... te veías tan hermosa como siempre.",
        en: "I remember the very first day you came into my life... you looked as beautiful as ever."
      },
      chars: { me: { pos: "pos-center", expr: "happy" } }
    },
    {
      chapter: { es: "Cap. 1 · 7 de septiembre, 2026", en: "Ch. 1 · September 7, 2026" },
      location: { es: "Santo Domingo · El encuentro", en: "Santo Domingo · The Meeting" },
      bg: "bg-santo-domingo",
      memory: true,
      flash: true,
      speaker: { es: "Narrador", en: "Narrator" },
      activeChar: null,
      text: {
        es: "¡Pum! La pantalla del teléfono se difumina y el recuerdo nos lleva directo a Santo Domingo, cuando fui a buscarte junto con mi madre y mi padre.",
        en: "Boom! The phone screen fades away and the memory takes us straight to Santo Domingo, when I went to pick you up with my mom and dad."
      },
      chars: {
        mom: { pos: "pos-far-left", expr: "happy" },
        me: { pos: "pos-mid-left", expr: "happy" },
        nammi: { pos: "pos-mid-right", expr: "blush" },
        dad: { pos: "pos-far-right", expr: "happy" }
      }
    },
    {
      chapter: { es: "Cap. 1 · 7 de septiembre, 2026", en: "Ch. 1 · September 7, 2026" },
      location: { es: "Santo Domingo · El encuentro", en: "Santo Domingo · The Meeting" },
      bg: "bg-santo-domingo",
      memory: true,
      speaker: { es: "Madre", en: "Mom" },
      activeChar: "mom",
      text: {
        es: "¡Qué alegría por fin conocerte en persona, Nammigris! Este muchacho llevaba tiempo esperando este momento.",
        en: "What a joy to finally meet you in person, Nammigris! This boy had been waiting for this moment for so long."
      },
      chars: {
        mom: { pos: "pos-far-left", expr: "happy" },
        me: { pos: "pos-mid-left", expr: "blush" },
        nammi: { pos: "pos-mid-right", expr: "happy" },
        dad: { pos: "pos-far-right", expr: "happy" }
      }
    },
    {
      chapter: { es: "Cap. 1 · 7 de septiembre, 2026", en: "Ch. 1 · September 7, 2026" },
      location: { es: "Santo Domingo · El encuentro", en: "Santo Domingo · The Meeting" },
      bg: "bg-santo-domingo",
      memory: true,
      speaker: { es: "Padre", en: "Dad" },
      activeChar: "dad",
      text: {
        es: "Bienvenida a la familia. Desde hoy esta también es tu casa.",
        en: "Welcome to the family. Starting today, this is your home too."
      },
      chars: {
        mom: { pos: "pos-far-left", expr: "happy" },
        me: { pos: "pos-mid-left", expr: "happy" },
        nammi: { pos: "pos-mid-right", expr: "happy" },
        dad: { pos: "pos-far-right", expr: "happy" }
      }
    },
    {
      chapter: { es: "Cap. 1 · 7 de septiembre, 2026", en: "Ch. 1 · September 7, 2026" },
      location: { es: "Santo Domingo · El encuentro", en: "Santo Domingo · The Meeting" },
      bg: "bg-santo-domingo",
      memory: true,
      speaker: { es: "Tú", en: "You" },
      activeChar: "me",
      text: {
        es: "Ahí empezó nuestra historia el 7 de septiembre de 2026... y cada día después de ese valió oro.",
        en: "That's where our story began on September 7, 2026... and every single day after that was worth its weight in gold."
      },
      chars: {
        mom: { pos: "pos-far-left", expr: "happy" },
        me: { pos: "pos-mid-left", expr: "happy" },
        nammi: { pos: "pos-mid-right", expr: "blush" },
        dad: { pos: "pos-far-right", expr: "happy" }
      }
    }
  ],
  random01: [
    {
      chapter: { es: "Historia Aparte · Día Random 01", en: "Side Story · Random Day 01" },
      location: { es: "En casa · Después de la escuela", en: "At Home · After School" },
      bg: "bg-home-warm",
      memory: false,
      speaker: { es: "Tú", en: "You" },
      activeChar: "me",
      text: {
        es: "Era una tarde tranquila después de la escuela. Nos quedamos los dos en la casa hablando, abrazándonos, besándonos, viendo videos y jugando juegos para dos en el teléfono.",
        en: "It was a quiet afternoon after school. Just the two of us stayed home talking, hugging, kissing, watching videos, and playing two-player games on the phone."
      },
      chars: {
        me: { pos: "pos-mid-left", expr: "happy" },
        nammi: { pos: "pos-mid-right", expr: "blush" }
      }
    },
    {
      chapter: { es: "Historia Aparte · Día Random 01", en: "Side Story · Random Day 01" },
      location: { es: "En casa · El Camry 2010", en: "At Home · The 2010 Camry" },
      bg: "bg-home-warm",
      memory: false,
      speaker: { es: "Tú", en: "You" },
      activeChar: "me",
      text: {
        es: "Luego nos dieron ganas de ir a Wendy's, así que fui a buscar el Toyota Camry 2010 de mi amigo Óscar para pasar a buscarte.",
        en: "Then we felt like going to Wendy's, so I went to pick up my friend Óscar's 2010 Toyota Camry to come get you."
      },
      chars: {
        me: { pos: "pos-mid-left", expr: "happy" },
        nammi: { pos: "pos-mid-right", expr: "happy" }
      }
    },
    {
      chapter: { es: "Historia Aparte · Día Random 01", en: "Side Story · Random Day 01" },
      location: { es: "Frente a la casa · Discusión", en: "Outside the House · Argument" },
      bg: "bg-home-warm",
      memory: false,
      speaker: { es: "Steysy", en: "Steysy" },
      activeChar: "steysy",
      text: {
        es: "¿Dónde está Iris? ¿Dónde está Iris? La necesitamos para que cumpla sus responsabilidades domésticas allí en la casa.",
        en: "Where is Iris? Where is Iris? We need her to fulfill her household responsibilities back at the house."
      },
      chars: {
        steysy: { pos: "pos-far-left", expr: "angry" },
        esterling: { pos: "pos-mid-left", expr: "angry" },
        nammi: { pos: "pos-mid-right", expr: "surprised" },
        me: { pos: "pos-far-right", expr: "angry" }
      }
    },
    {
      chapter: { es: "Historia Aparte · Día Random 01", en: "Side Story · Random Day 01" },
      location: { es: "Frente a la casa · Discusión", en: "Outside the House · Argument" },
      bg: "bg-home-warm",
      memory: false,
      speaker: { es: "Narrador", en: "Narrator" },
      activeChar: "me",
      text: {
        es: "Iris ya vivía con nosotros y no tenía nada que buscar por allá. Aun así, Steysy intentó sacarla del carro y empezó a insultarla.",
        en: "Iris was already living with us and had nothing left to do over there. Even so, Steysy tried to pull her out of the car and started insulting her."
      },
      chars: {
        steysy: { pos: "pos-far-left", expr: "angry" },
        esterling: { pos: "pos-mid-left", expr: "angry" },
        nammi: { pos: "pos-mid-right", expr: "surprised" },
        me: { pos: "pos-far-right", expr: "angry" }
      }
    },
    {
      chapter: { es: "Historia Aparte · Día Random 01", en: "Side Story · Random Day 01" },
      location: { es: "Wendy's · Todo en calma", en: "Wendy's · Everything Calm" },
      bg: "bg-wendys",
      memory: false,
      speaker: { es: "Tú", en: "You" },
      activeChar: "me",
      text: {
        es: "Después le contamos todo a mi madre, dejamos atrás ese mal rato y nos fuimos tranquilamente a comer a Wendy's antes de regresar a la casa en paz.",
        en: "Afterward we told my mom everything, put that unpleasant moment behind us, and went peacefully to eat at Wendy's before heading back home."
      },
      chars: {
        mom: { pos: "pos-far-left", expr: "happy" },
        me: { pos: "pos-mid-left", expr: "happy" },
        nammi: { pos: "pos-mid-right", expr: "happy" }
      }
    }
  ]
};

/* ELEMENTOS DOM (con protección si alguno no existe en el HTML actual) */
const startScreen = document.getElementById("start-screen");
const vnWrapper = document.getElementById("vn-wrapper");
const vnFrame = document.getElementById("vn-frame");
const castLayer = document.getElementById("cast-layer");
const flashOverlay = document.getElementById("flash-overlay");
const chapterBadge = document.getElementById("chapter-badge");
const locationBadge = document.getElementById("location-badge");
const propCard = document.getElementById("prop-card");
const propLabel = document.getElementById("prop-label");
const propCaption = document.getElementById("prop-caption");
const speakerName = document.getElementById("speaker-name");
const lineCounter = document.getElementById("line-counter");
const dialogueText = document.getElementById("dialogue-text");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const dialogueBox = document.getElementById("dialogue-box");

const heroWrapper = document.querySelector(".hero-wrapper");
const appContainer = document.getElementById("app");
const subtitleEl = document.getElementById("hero-subtitle");
const dateRangeEl = document.querySelector(".date-range");
const titleEl = document.querySelector(".main-title");
const btnEs = document.getElementById("btn-es");
const btnEn = document.getElementById("btn-en");
const startBtn = document.getElementById("start-btn");
const randomBtn = document.getElementById("random-btn");

/* CREAR SLOTS DE PERSONAJES EN ESCENA SOLO SI EXISTE castLayer */
const spriteSlots = {};
if (castLayer) {
  Object.keys(charactersSVG).forEach((key) => {
    const slot = document.createElement("div");
    slot.className = "sprite-slot";
    slot.id = `slot-${key}`;
    slot.innerHTML = charactersSVG[key].svg;
    castLayer.appendChild(slot);
    spriteSlots[key] = slot;

    const scheduleBlink = () => {
      slot.classList.add("is-blinking");
      setTimeout(() => slot.classList.remove("is-blinking"), 140);
      setTimeout(scheduleBlink, 2300 + Math.random() * 2700);
    };
    setTimeout(scheduleBlink, 1400 + Math.random() * 1800);
  });
}

function applyExpression(slot, expr) {
  if (!slot) return;
  const mouth = slot.querySelector(".mouth-path");
  const browL = slot.querySelector(".brow-left");
  const browR = slot.querySelector(".brow-right");
  if (!mouth || !browL || !browR) return;

  slot.classList.toggle("expr-blush", expr === "blush");

  if (expr === "happy") {
    mouth.setAttribute("d", "M157 179 Q170 190 183 179");
    browL.setAttribute("d", "M131 130 Q146 123 160 129");
    browR.setAttribute("d", "M180 129 Q194 123 209 130");
  } else if (expr === "blush") {
    mouth.setAttribute("d", "M158 180 Q170 188 182 180");
    browL.setAttribute("d", "M131 133 Q146 127 160 132");
    browR.setAttribute("d", "M180 132 Q194 127 209 133");
  } else if (expr === "surprised") {
    mouth.setAttribute("d", "M165 180 A5 6.5 0 1 0 175 180 A5 6.5 0 1 0 165 180");
    browL.setAttribute("d", "M131 124 Q146 116 160 124");
    browR.setAttribute("d", "M180 124 Q194 116 209 124");
  } else if (expr === "angry") {
    mouth.setAttribute("d", "M158 183 Q170 177 182 183");
    browL.setAttribute("d", "M131 127 L160 136");
    browR.setAttribute("d", "M209 127 L180 136");
  } else {
    mouth.setAttribute("d", "M158 179 Q170 182 182 179");
    browL.setAttribute("d", "M131 132 Q146 126 160 131");
    browR.setAttribute("d", "M180 131 Q194 126 209 132");
  }
}

function setTextIfExists(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function updateLanguageUI() {
  const t = uiText[currentLang];
  document.documentElement.lang = currentLang;

  setTextIfExists("start-subtitle", t.subtitle);
  setTextIfExists("start-title", t.title);
  setTextIfExists("start-desc", t.desc);
  setTextIfExists("btn-start-main", t.startMain);
  setTextIfExists("btn-open-side", t.openSide);
  setTextIfExists("side-panel-title", t.sidePanelTitle);
  setTextIfExists("r01-tag", t.r01Tag);
  setTextIfExists("r01-name", t.r01Name);
  setTextIfExists("r01-desc", t.r01Desc);
  setTextIfExists("r02-tag", t.r02Tag);
  setTextIfExists("r02-name", t.r02Name);
  setTextIfExists("r02-desc", t.r02Desc);
  setTextIfExists("btn-back-menu", t.menuBtn);
  setTextIfExists("control-hint", t.hint);

  if (dateRangeEl) dateRangeEl.textContent = t.subtitle.toUpperCase();
  if (titleEl) titleEl.textContent = t.title;
  if (subtitleEl) subtitleEl.textContent = t.desc;
  if (startBtn) startBtn.textContent = t.startMain;
  if (randomBtn) randomBtn.textContent = t.openSide;

  if (btnEs && btnEn) {
    btnEs.classList.toggle("active", currentLang === "es");
    btnEn.classList.toggle("active", currentLang === "en");
  }

  if (prevBtn) prevBtn.textContent = t.prev;
  if (restartBtn) restartBtn.textContent = t.restart;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    if (btn.dataset.lang) {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    }
  });

  if (vnWrapper && !vnWrapper.classList.contains("hidden")) {
    renderLine(currentLineIndex, false);
  }
}

function renderLine(index, allowFlash = true) {
  const script = stories[activeStoryKey];
  if (!script) return;
  const line = script[index];
  if (!line) return;

  const t = uiText[currentLang];

  if (allowFlash && line.flash && flashOverlay) {
    flashOverlay.classList.add("pop");
    setTimeout(() => flashOverlay.classList.remove("pop"), 220);
  }

  document.querySelectorAll(".scene-bg").forEach((bg) => {
    bg.classList.toggle("active", bg.classList.contains(line.bg));
  });

  if (vnFrame) vnFrame.classList.toggle("memory-active", Boolean(line.memory));
  if (chapterBadge) chapterBadge.textContent = line.chapter[currentLang];
  if (locationBadge) locationBadge.textContent = line.location[currentLang];

  if (propCard) {
    if (line.prop) {
      propCard.classList.remove("hidden");
      if (propLabel) propLabel.textContent = line.prop.label[currentLang];
      if (propCaption) propCaption.textContent = line.prop.caption[currentLang];
    } else {
      propCard.classList.add("hidden");
    }
  }

  if (speakerName) speakerName.textContent = line.speaker[currentLang];
  if (lineCounter) lineCounter.textContent = `${index + 1} / ${script.length}`;
  if (dialogueText) dialogueText.textContent = line.text[currentLang];

  Object.keys(spriteSlots).forEach((key) => {
    const slot = spriteSlots[key];
    const state = line.chars ? line.chars[key] : null;
    slot.classList.remove("pos-center", "pos-far-left", "pos-mid-left", "pos-mid-right", "pos-far-right", "speaking");

    if (state) {
      slot.classList.add("visible", state.pos);
      if (line.activeChar === key) {
        slot.classList.add("speaking");
      }
      applyExpression(slot, state.expr);
    } else {
      slot.classList.remove("visible");
    }
  });

  if (prevBtn) prevBtn.disabled = index === 0;
  if (nextBtn) nextBtn.textContent = index === script.length - 1 ? t.finish : t.next;
}

function renderStoryCard(storyKey, lineIdx = 0) {
  if (!appContainer) return;
  const script = stories[storyKey] || stories.main;
  const safeIdx = Math.max(0, Math.min(lineIdx, script.length - 1));
  currentLineIndex = safeIdx;
  const line = script[safeIdx];

  let readerBox = document.getElementById("vn-reader-box");
  if (!readerBox) {
    readerBox = document.createElement("div");
    readerBox.id = "vn-reader-box";
    readerBox.className = "story-card";
    readerBox.style.margin = "20px auto 0";
    appContainer.appendChild(readerBox);
  }

  if (heroWrapper) heroWrapper.style.display = "none";
  readerBox.style.display = "block";

  const charSvg =
    line.activeChar && charactersSVG[line.activeChar]
      ? `<div style="width:120px;margin:0 auto 10px;">${charactersSVG[line.activeChar].svg}</div>`
      : "";

  const isEs = currentLang === "es";
  const prevLabel = isEs ? "Anterior" : "Previous";
  const nextLabel = safeIdx < script.length - 1 ? (isEs ? "Siguiente" : "Next") : (isEs ? "Volver al inicio" : "Back to start");
  const menuLabel = isEs ? "Menú" : "Menu";

  readerBox.innerHTML = `
    <p class="date-range">${line.chapter[currentLang]} · ${line.location[currentLang]}</p>
    ${charSvg}
    <h2 class="main-title" style="font-size:1.45rem;margin-bottom:8px;">${line.speaker[currentLang]}</h2>
    <p class="subtitle" style="margin-bottom:22px;">${line.text[currentLang]}</p>
    <p class="date-range" style="margin-bottom:16px;opacity:0.8;">${safeIdx + 1} / ${script.length}</p>
    <div class="actions">
      <button id="reader-prev" class="btn-secondary" type="button" ${safeIdx === 0 ? "disabled" : ""}>${prevLabel}</button>
      <button id="reader-next" class="btn-primary" type="button">${nextLabel}</button>
      <button id="reader-menu" class="btn-secondary" type="button">${menuLabel}</button>
    </div>
  `;

  const rPrev = document.getElementById("reader-prev");
  const rNext = document.getElementById("reader-next");
  const rMenu = document.getElementById("reader-menu");

  if (rPrev) {
    rPrev.addEventListener("click", () => renderStoryCard(storyKey, safeIdx - 1));
  }
  if (rNext) {
    rNext.addEventListener("click", () => {
      if (safeIdx < script.length - 1) {
        renderStoryCard(storyKey, safeIdx + 1);
      } else {
        backToMenu();
      }
    });
  }
  if (rMenu) {
    rMenu.addEventListener("click", backToMenu);
  }
}

function startStory(storyKey) {
  activeStoryKey = stories[storyKey] ? storyKey : "main";
  currentLineIndex = 0;

  if (startScreen && vnWrapper) {
    startScreen.classList.add("hidden");
    vnWrapper.classList.remove("hidden");
    renderLine(0, true);
  } else {
    renderStoryCard(activeStoryKey, 0);
  }
}

function backToMenu() {
  const readerBox = document.getElementById("vn-reader-box");
  if (readerBox) readerBox.style.display = "none";
  if (heroWrapper) heroWrapper.style.display = "flex";

  if (vnWrapper && startScreen) {
    vnWrapper.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }
}

function goNext() {
  const script = stories[activeStoryKey];
  if (!script) return;
  if (currentLineIndex < script.length - 1) {
    currentLineIndex += 1;
    renderLine(currentLineIndex, true);
  } else {
    backToMenu();
  }
}

function goPrev() {
  if (currentLineIndex > 0) {
    currentLineIndex -= 1;
    renderLine(currentLineIndex, false);
  }
}

/* EVENTOS (todos protegidos con if) */
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.lang) {
      currentLang = btn.dataset.lang;
    } else if (btn.id === "btn-en") {
      currentLang = "en";
    } else {
      currentLang = "es";
    }
    updateLanguageUI();
  });
});

if (btnEs) {
  btnEs.addEventListener("click", () => {
    currentLang = "es";
    updateLanguageUI();
  });
}

if (btnEn) {
  btnEn.addEventListener("click", () => {
    currentLang = "en";
    updateLanguageUI();
  });
}

const toggleLangBtn = document.getElementById("btn-toggle-lang");
if (toggleLangBtn) {
  toggleLangBtn.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    updateLanguageUI();
  });
}

const startMainBtn = document.getElementById("btn-start-main");
if (startMainBtn) {
  startMainBtn.addEventListener("click", () => startStory("main"));
}

if (startBtn) {
  startBtn.addEventListener("click", () => startStory("main"));
}

const openSideBtn = document.getElementById("btn-open-side");
if (openSideBtn) {
  openSideBtn.addEventListener("click", () => {
    const panel = document.getElementById("side-stories-panel");
    if (panel) panel.classList.toggle("hidden");
  });
}

if (randomBtn) {
  randomBtn.addEventListener("click", () => startStory("random01"));
}

document.querySelectorAll(".side-item[data-story]").forEach((btn) => {
  btn.addEventListener("click", () => startStory(btn.dataset.story));
});

const backMenuBtn = document.getElementById("btn-back-menu");
if (backMenuBtn) {
  backMenuBtn.addEventListener("click", backToMenu);
}

if (nextBtn) nextBtn.addEventListener("click", goNext);
if (prevBtn) prevBtn.addEventListener("click", goPrev);
if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    currentLineIndex = 0;
    renderLine(0, true);
  });
}
if (dialogueBox) dialogueBox.addEventListener("click", goNext);

document.addEventListener("keydown", (e) => {
  if (!vnWrapper || vnWrapper.classList.contains("hidden")) return;
  if (e.code === "Space" || e.code === "ArrowRight") {
    e.preventDefault();
    goNext();
  } else if (e.code === "ArrowLeft") {
    e.preventDefault();
    goPrev();
  }
});

updateLanguageUI();const canvas = document.getElementById("world-canvas");
const ctx = canvas.getContext("2d");

const scenePill = document.getElementById("scene-pill");
const statusNote = document.getElementById("status-note");
const promptBadge = document.getElementById("prompt-badge");
const dialoguePanel = document.getElementById("dialogue-panel");
const speakerLabel = document.getElementById("speaker-label");
const dialogueBody = document.getElementById("dialogue-body");
const btnCloseDialogue = document.getElementById("btn-close-dialogue");
const btnInteract = document.getElementById("btn-interact");
const btnLang = document.getElementById("btn-lang");
const btnNextScene = document.getElementById("btn-next-scene");

let lang = "es";
let sceneIndex = 0;

const scenes = [
  {
    id: "santo-domingo",
    label: { es: "Santo Domingo · 7 Sep 2026", en: "Santo Domingo · Sep 7, 2026" },
    hasTraffic: true,
    trafficIntervalMs: 2000,
    npcs: [
      {
        id: "nammi",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 560,
        y: 385,
        color: "#e6be5a",
        canTalk: true,
        refusalText: {
          es: "Nammigris mira hacia los edificios y prefiere quedarse callada un momento.",
          en: "Nammigris looks toward the buildings and prefers staying quiet for a moment."
        },
        lines: {
          es: [
            "Hola... eh, perdón, mi español todavía es muy poquito.",
            "Es la primera vez que nos vemos aquí en Santo Domingo... estoy un poco nerviosa, pero contenta."
          ],
          en: [
            "Hi... uh, sorry, my Spanish is still very little.",
            "It's our first time meeting here in Santo Domingo... a bit nervous, but happy."
          ]
        },
        lineIdx: 0
      },
      {
        id: "mom",
        name: { es: "Madre", en: "Mom" },
        x: 360,
        y: 385,
        color: "#5c3822",
        canTalk: true,
        refusalText: {
          es: "Madre está pendiente al tránsito: 'Espera un segundito, hijo, mira cómo está este tapón'.",
          en: "Mom is watching traffic: 'Wait a second, son, look at this traffic jam'."
        },
        lines: {
          es: [
            "¡Qué emoción este primer encuentro! Ve hablándole con calma que ella está aprendiendo español poco a poco."
          ],
          en: [
            "How exciting this first meeting is! Talk to her calmly since she's learning Spanish little by little."
          ]
        },
        lineIdx: 0
      },
      {
        id: "dad",
        name: { es: "Padre", en: "Dad" },
        x: 720,
        y: 385,
        color: "#2b3545",
        canTalk: false,
        refusalText: {
          es: "Padre está concentrado en la calle y no quiere hablar ahora mismo.",
          en: "Dad is focused on the street and doesn't want to talk right now."
        },
        lines: {
          es: ["Todo tranquilo por aquí."],
          en: ["All calm over here."]
        },
        lineIdx: 0
      }
    ]
  },
  {
    id: "casa-camry",
    label: { es: "Higüey · Tarde & Camry 2010", en: "Higüey · Afternoon & 2010 Camry" },
    hasTraffic: false,
    trafficIntervalMs: 2000,
    npcs: [
      {
        id: "nammi-home",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 540,
        y: 385,
        color: "#e6be5a",
        canTalk: true,
        refusalText: {
          es: "Nammigris se ríe bajito concentrada en el juego y no quiere hablar ahora.",
          en: "Nammigris chuckles quietly focused on the game and doesn't want to talk right now."
        },
        lines: {
          es: [
            "Ya entiendo mucho más español que el primer día... ¿vamos a buscar el Camry 2010 e ir a Wendy's?"
          ],
          en: [
            "I understand way more Spanish than the first day... should we get the 2010 Camry and go to Wendy's?"
          ]
        },
        lineIdx: 0
      },
      {
        id: "steysy",
        name: { es: "Steysy", en: "Steysy" },
        x: 270,
        y: 385,
        color: "#4a2e38",
        canTalk: false,
        refusalText: {
          es: "Steysy está molesta y no quiere hablar contigo en este momento.",
          en: "Steysy is upset and doesn't want to talk to you right now."
        },
        lines: {
          es: ["..."],
          en: ["..."]
        },
        lineIdx: 0
      }
    ]
  }
];

const player = {
  x: 180,
  y: 390,
  speed: 4.2,
  color: "#d49868"
};

const keys = {
  up: false,
  down: false,
  left: false,
  right: false
};

const trafficCars = [];
const carColors = ["#d9534f", "#f0ad4e", "#5bc0de", "#9b59b6", "#2ecc71", "#e67e22"];

function spawnTrafficCar() {
  const currentScene = scenes[sceneIndex];
  if (!currentScene || !currentScene.hasTraffic) return;

  // Evita apilar demasiados autos encima uno del otro
  const tooClose = trafficCars.some((c) => c.x < 150);
  if (tooClose) return;

  trafficCars.push({
    x: -95,
    y: 306,
    w: 78,
    h: 34,
    speed: 1.35 + Math.random() * 0.5,
    color: carColors[Math.floor(Math.random() * carColors.length)]
  });
}

setInterval(() => {
  spawnTrafficCar();
  if (statusNote) {
    const currentScene = scenes[sceneIndex];
    if (currentScene && currentScene.hasTraffic) {
      statusNote.textContent =
        lang === "es"
          ? `Tapón cada 2s · Autos: ${trafficCars.length}`
          : `Traffic every 2s · Cars: ${trafficCars.length}`;
    } else {
      statusNote.textContent = lang === "es" ? "Ambiente tranquilo" : "Quiet setting";
    }
  }
}, 2000);

function getNearestNpc() {
  const currentScene = scenes[sceneIndex];
  let nearest = null;
  let bestDist = 78;

  for (const npc of currentScene.npcs) {
    const dx = npc.x - player.x;
    const dy = npc.y - player.y;
    const dist = Math.hypot(dx, dy);
    if (dist < bestDist) {
      bestDist = dist;
      nearest = npc;
    }
  }
  return nearest;
}

function interact() {
  const npc = getNearestNpc();
  if (!npc) {
    dialoguePanel.classList.remove("hidden");
    speakerLabel.textContent = lang === "es" ? "Sistema" : "System";
    dialogueBody.textContent =
      lang === "es"
        ? "Acércate a alguien para intentar hablar."
        : "Walk closer to someone to try talking.";
    return;
  }

  dialoguePanel.classList.remove("hidden");
  speakerLabel.textContent = npc.name[lang];

  if (!npc.canTalk) {
    dialogueBody.textContent = npc.refusalText[lang];
    return;
  }

  const list = npc.lines[lang];
  dialogueBody.textContent = list[npc.lineIdx % list.length];
  npc.lineIdx += 1;
}

function updateTopBar() {
  const currentScene = scenes[sceneIndex];
  scenePill.textContent = currentScene.label[lang];
  btnInteract.textContent = lang === "es" ? "Interactuar" : "Interact";
  btnNextScene.textContent = lang === "es" ? "Siguiente lugar" : "Next place";
}

function switchScene() {
  sceneIndex = (sceneIndex + 1) % scenes.length;
  trafficCars.length = 0;
  player.x = 180;
  player.y = 390;
  dialoguePanel.classList.add("hidden");
  updateTopBar();
  if (scenes[sceneIndex].hasTraffic) {
    spawnTrafficCar();
  }
}

function drawSantoDomingoBg() {
  // Cielo urbano
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, "#182438");
  sky.addColorStop(1, "#2f4868");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 260);

  // Edificios de Santo Domingo
  const buildings = [
    { x: 25, y: 75, w: 95, h: 185, c: "#233044" },
    { x: 135, y: 45, w: 110, h: 215, c: "#1c2638" },
    { x: 265, y: 95, w: 85, h: 165, c: "#28374e" },
    { x: 375, y: 35, w: 125, h: 225, c: "#192232" },
    { x: 525, y: 80, w: 100, h: 180, c: "#243248" },
    { x: 650, y: 55, w: 115, h: 205, c: "#1d283a" },
    { x: 785, y: 90, w: 140, h: 170, c: "#26354c" }
  ];

  buildings.forEach((b) => {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);

    ctx.fillStyle = "rgba(255, 224, 130, 0.25)";
    for (let wy = b.y + 16; wy < b.y + b.h - 24; wy += 28) {
      for (let wx = b.x + 14; wx < b.x + b.w - 22; wx += 26) {
        ctx.fillRect(wx, wy, 10, 14);
      }
    }
  });

  // Calle y tapón
  ctx.fillStyle = "#2b303a";
  ctx.fillRect(0, 260, canvas.width, 95);

  ctx.strokeStyle = "#f2c94c";
  ctx.setLineDash([22, 18]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 308);
  ctx.lineTo(canvas.width, 308);
  ctx.stroke();
  ctx.setLineDash([]);

  // Autos del tapón
  trafficCars.forEach((car) => {
    ctx.fillStyle = car.color;
    ctx.beginPath();
    ctx.roundRect(car.x, car.y, car.w, car.h, 7);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.fillRect(car.x + 12, car.y + 6, car.w - 24, 10);

    // Faros traseros / delanteros
    ctx.fillStyle = "#ffe58f";
    ctx.fillRect(car.x + car.w - 5, car.y + 7, 5, 7);
    ctx.fillStyle = "#ff7875";
    ctx.fillRect(car.x, car.y + 7, 5, 7);
  });

  // Acera donde caminan los personajes
  ctx.fillStyle = "#4b5262";
  ctx.fillRect(0, 355, canvas.width, canvas.height - 355);
}

function drawHomeBg() {
  ctx.fillStyle = "#241c1a";
  ctx.fillRect(0, 0, canvas.width, 340);

  ctx.fillStyle = "#3b2c27";
  ctx.fillRect(0, 340, canvas.width, canvas.height - 340);

  // Silueta sencilla del Camry 2010 estacionado
  ctx.fillStyle = "#8c96a6";
  ctx.beginPath();
  ctx.roundRect(670, 290, 175, 52, 12);
  ctx.fill();
  ctx.fillStyle = "#202630";
  ctx.beginPath();
  ctx.arc(708, 344, 16, 0, Math.PI * 2);
  ctx.arc(808, 344, 16, 0, Math.PI * 2);
  ctx.fill();
}

function drawCharacter(x, y, color, labelText, highlight = false, canTalk = true) {
  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(x, y + 36, 22, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cuerpo
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x - 14, y - 6, 28, 40, 8);
  ctx.fill();

  // Cabeza
  ctx.fillStyle = "#f2c6a0";
  ctx.beginPath();
  ctx.arc(x, y - 20, 15, 0, Math.PI * 2);
  ctx.fill();

  if (highlight) {
    ctx.strokeStyle = "#ffd666";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x - 22, y - 42, 44, 84);
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "600 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  const statusTag = canTalk ? "" : " · ✕";
  ctx.fillText(`${labelText}${statusTag}`, x, y - 48);
}

function update() {
  if (keys.left) player.x -= player.speed;
  if (keys.right) player.x += player.speed;
  if (keys.up) player.y -= player.speed * 0.7;
  if (keys.down) player.y += player.speed * 0.7;

  player.x = Math.max(35, Math.min(canvas.width - 35, player.x));
  player.y = Math.max(372, Math.min(canvas.height - 45, player.y));

  for (let i = trafficCars.length - 1; i >= 0; i--) {
    const car = trafficCars[i];
    // Si hay otro auto adelante cerca, frena formando tapón
    const carAhead = trafficCars.some(
      (other) => other !== car && other.x > car.x && other.x - car.x < car.w + 18
    );
    if (!carAhead) {
      car.x += car.speed;
    }
    if (car.x > canvas.width + 120) {
      trafficCars.splice(i, 1);
    }
  }

  const nearest = getNearestNpc();
  if (nearest) {
    promptBadge.classList.remove("hidden");
    promptBadge.textContent =
      lang === "es"
        ? `[E] Interactuar con ${nearest.name.es}`
        : `[E] Interact with ${nearest.name.en}`;
  } else {
    promptBadge.classList.add("hidden");
  }
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (scenes[sceneIndex].hasTraffic) {
    drawSantoDomingoBg();
  } else {
    drawHomeBg();
  }

  const nearest = getNearestNpc();
  scenes[sceneIndex].npcs.forEach((npc) => {
    drawCharacter(npc.x, npc.y, npc.color, npc.name[lang], nearest && nearest.id === npc.id, npc.canTalk);
  });

  drawCharacter(player.x, player.y, player.color, lang === "es" ? "Tú" : "You", false, true);
}

function loop() {
  update();
  render();
  requestAnimationFrame(loop);
}

// Controles teclado
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") keys.up = true;
  if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") keys.down = true;
  if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = true;
  if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = true;
  if (e.key.toLowerCase() === "e" || e.key === "Enter") interact();
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") keys.up = false;
  if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") keys.down = false;
  if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = false;
  if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = false;
});

// Controles táctiles
document.querySelectorAll(".pad-btn").forEach((btn) => {
  const dir = btn.dataset.dir;
  const press = (e) => {
    e.preventDefault();
    keys[dir] = true;
    btn.classList.add("pressed");
  };
  const release = (e) => {
    e.preventDefault();
    keys[dir] = false;
    btn.classList.remove("pressed");
  };
  btn.addEventListener("pointerdown", press);
  btn.addEventListener("pointerup", release);
  btn.addEventListener("pointerleave", release);
  btn.addEventListener("pointercancel", release);
});

btnInteract.addEventListener("click", interact);
btnCloseDialogue.addEventListener("click", () => dialoguePanel.classList.add("hidden"));
btnLang.addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  updateTopBar();
});
btnNextScene.addEventListener("click", switchScene);

updateTopBar();
spawnTrafficCar();
loop();