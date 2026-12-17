(function () {
  const CYCLES = {
    '3-4': {
      tag: 'Ponencia 3.º y 4.º de Primaria (8–10 años)',
      title: '¡Misión CiberExploradores!',
      lead: 'Internet es genial para jugar, aprender y ver vídeos divertidos, pero igual que miramos antes de cruzar la calle, en la red también usamos nuestro escudo de seguridad.',
      slides: [
        {
          id: 's1',
          dotLabel: '1. Tu tesoro',
          color: '',
          title: 'Tus datos son un tesoro secreto',
          subtitle: 'Qué cosas NO contamos nunca en juegos ni vídeos',
          cardsClass: 'cards-2',
          cards: [
            {
              tone: 'alert',
              title: '🔒 Lo que se queda en secreto',
              list: [
                'Tu nombre y apellidos completos.',
                'La calle donde vives o el nombre de tu colegio (¡ojo con salir con el uniforme!).',
                'Tu número de teléfono o el de tus padres.',
                'Tus contraseñas (ni siquiera a tu mejor amigo).'
              ]
            },
            {
              tone: 'good',
              title: '🛡️ Lo que SÍ puedes usar',
              list: [
                'Un apodo divertido que no diga tu nombre real (por ejemplo, «TigreAzul9»).',
                'Un dibujo o avatar en lugar de tu foto real en juegos.',
                'Preguntar siempre a mamá, papá o tu profe antes de registrarte en un juego nuevo.'
              ]
            }
          ],
          rule: 'Regla de oro: Si no se lo dirías a una persona desconocida por la calle, tampoco lo escribas en Internet.',
          ruleTone: ''
        },
        {
          id: 's2',
          dotLabel: '2. Desconocidos',
          color: 'coral',
          title: 'Juegos online y personas desconocidas',
          subtitle: 'Un muñeco simpático en la pantalla no siempre es un niño de tu edad',
          cardsClass: 'cards-3',
          cards: [
            {
              tone: 'warn',
              title: '🎭 Perfiles con disfraz',
              text: 'En juegos como Roblox o en chats cualquiera puede ponerse una foto de niño o decir «tengo 9 años» aunque sea un adulto.'
            },
            {
              tone: 'warn',
              title: '🎁 «Te regalo monedas o skins»',
              text: 'Desconfía si alguien que no conoces en persona te promete regalos, Robux gratis o te pide pasar a hablar en otra app en secreto.'
            },
            {
              tone: 'good',
              title: '🗣️ ¡Nunca guardes secretos raros!',
              text: 'Si alguien te pide una foto, te pregunta cosas íntimas o te hace sentir incómodo: di NO, cierra el chat y cuéntaselo al momento a un adulto.'
            }
          ],
          rule: 'En los juegos, juega solo con amigos del cole o de confianza, y con el chat cerrado a desconocidos.',
          ruleTone: 'amber'
        },
        {
          id: 's3',
          dotLabel: '3. Buen trato',
          color: 'teal',
          title: 'Respeto en el patio y en la pantalla',
          subtitle: 'Detrás de cada avatar hay una persona real con sentimientos',
          cardsClass: 'cards-2',
          cards: [
            {
              tone: 'good',
              title: '🤝 Ser buen compañero digital',
              list: [
                'Trata en los chats y juegos igual de bien que en el recreo.',
                'Pide permiso antes de hacer una foto o grabar a un compañero.',
                'Si ves que se burlan de alguien en un grupo o juego, NO te rías ni lo reenvíes: apóyalo y avisa a un profe o a tu familia.'
              ]
            },
            {
              tone: 'alert',
              title: '🚫 Lo que hace daño de verdad',
              list: [
                'Insultar, poner motes o echar a alguien de un grupo para hacerle sentir mal.',
                'Reenviar fotos o vídeos graciosos de alguien para burlarse.',
                'Escribir cosas hirientes pensando «como es una pantalla, no pasa nada».'
              ]
            }
          ],
          rule: 'Si no te atreverías a decírselo a la cara en el patio, no lo escribas nunca en una pantalla.',
          ruleTone: 'teal'
        },
        {
          id: 's4',
          dotLabel: '4. Trampas y QR',
          color: 'amber',
          title: 'Cuidado con enlaces trampa y códigos QR',
          subtitle: '¿A dónde lleva cada cuadrado? A simple vista no se sabe',
          customHtml: `
            <div class="cards-2">
              <div class="kid-card" style="align-items:center;text-align:center;">
                <h3>Código QR 1</h3>
                <img src="assets/qr-sorpresa.svg" alt="Código QR de prueba 1" style="width:170px;height:170px;background:#fff;padding:6px;border-radius:12px;border:2px solid #cbd5e1;" />
                <p>¿Sabrías decir sin móvil si lleva a nuestra web o a una broma?</p>
                <div class="qr-demo-answer quiz-fb" style="background:#fef3c7;color:#92400e;">¡Sorpresa! Este lleva a una imagen graciosa de un mapache (sorpresa.html).</div>
              </div>
              <div class="kid-card" style="align-items:center;text-align:center;">
                <h3>Código QR 2</h3>
                <img src="assets/qr-web.svg" alt="Código QR de prueba 2" style="width:170px;height:170px;background:#fff;padding:6px;border-radius:12px;border:2px solid #cbd5e1;" />
                <p>Son dos dibujos muy parecidos, pero cada uno apunta a un sitio distinto.</p>
                <div class="qr-demo-answer quiz-fb" style="background:#ccfbf1;color:#115e59;">Este lleva a la guía oficial de ciberseguridad para familias.</div>
              </div>
            </div>
            <div style="margin-top:0.85rem;display:flex;justify-content:center;">
              <button type="button" class="btn-kid btn-kid-primary" id="kidsRevealQrBtn">Descubrir a dónde lleva cada QR</button>
            </div>
          `,
          rule: 'Antes de pinchar un enlace, abrir un regalo o escanear un QR desconocido, pide a un adulto que revise la dirección.',
          ruleTone: 'amber'
        },
        {
          id: 's5',
          dotLabel: '5. Reto en clase',
          color: 'purple',
          title: 'Juego en clase: ¿Seguro o Trampa?',
          subtitle: 'Levantad la mano en clase y elegid la respuesta correcta',
          quizzes: [
            {
              q: '1. En Roblox un jugador desconocido te dice: «Dame tu contraseña para ponerte 1.000 Robux gratis».',
              opts: [
                { text: 'Se la doy rápido', ok: false, fb: '¡Trampa! Nadie regala Robux pidiendo tu contraseña: te robará la cuenta.' },
                { text: '¡Es una trampa! Digo NO y aviso a mis padres', ok: true, fb: '¡Muy bien! Nunca compartas contraseñas ni creas en regalos mágicos.' }
              ]
            },
            {
              q: '2. Subes una foto con tu uniforme donde se ve el escudo del cole y el cartel de tu calle.',
              opts: [
                { text: 'Mejor no subirla: da pistas de dónde estoy', ok: true, fb: '¡Exacto! El uniforme y los carteles revelan datos personales.' },
                { text: 'No pasa nada, solo la ven mis amigos', ok: false, fb: 'Cuidado: una foto en Internet puede copiarse y llegar a desconocidos.' }
              ]
            },
            {
              q: '3. Alguien desconocido por chat te pide que no le cuentes a tus padres que habláis.',
              opts: [
                { text: 'Guardo el secreto para que no se enfade', ok: false, fb: '¡Nunca! Quien te pide ocultar cosas a tus padres no busca nada bueno.' },
                { text: 'Cierro el chat y se lo cuento enseguida a mamá o papá', ok: true, fb: '¡Campeón/a! Contarlo a un adulto de confianza te protege al instante.' }
              ]
            },
            {
              q: '4. Llega la hora de dormir y tienes la tablet o consola en la habitación.',
              opts: [
                { text: 'La dejo fuera cargando para descansar bien', ok: true, fb: '¡Genial! Dormir sin pantallas te da energía para el cole y evita sustos nocturnos.' },
                { text: 'La escondo bajo la almohada para jugar un rato', ok: false, fb: 'Dormir poco te cansa y conectarte de noche sin adultos es más arriesgado.' }
              ]
            }
          ],
          rule: 'Si algo en Internet te asusta, te da vergüenza o te hace sentir mal: NO es tu culpa. Cuéntaselo siempre a un adulto.',
          ruleTone: 'teal'
        },
        {
          id: 's6',
          dotLabel: '6. Vídeos y ayuda',
          color: 'teal',
          title: 'Vídeos para ver juntos y teléfonos de ayuda',
          subtitle: 'Cortos seleccionados especialmente para 3.º y 4.º de Primaria',
          videos: [
            { id: 'KzahZqZPwLc', title: 'UN VÍDEO MUY ESPECIAL (Versión larga)', channel: 'AEPD', note: 'Animación para pensar antes de compartir fotos o vídeos.' },
            { id: '-x1-hdcF2TU', title: 'PLANAZO DE FIN DE SEMANA (Versión larga)', channel: 'AEPD', note: 'Por qué no debemos contar en redes cuándo nos vamos de casa.' },
            { id: 'fcVyk8XzUiw', title: 'Planta cara al ciberacoso', channel: 'IS4K (INCIBE)', note: 'Cómo actuar y ayudar si alguien sufre burlas en la red.' },
            { id: 'eaItVLst-oM', title: 'Decálogo por la ciberconvivencia positiva', channel: 'PantallasAmigas', note: 'Diez ideas fáciles para llevarse bien en Internet.' },
            { id: 'qkDvoSqNkxc', title: 'Cuidado de la imagen y la privacidad', channel: 'PantallasAmigas', note: 'Por qué debemos cuidar lo que enseñamos en fotos y vídeos.' },
            { id: 'UrrQaeUKcas', title: '¿Cuántos amigos de verdad tienes?', channel: 'CULTURA NOVA', note: 'Diferencia entre seguidores de pantalla y amigos reales.' }
          ],
          rule: 'Teléfonos gratuitos por si tú o tu familia necesitáis ayuda: INCIBE 017 y Fundación ANAR 900 20 20 10.',
          ruleTone: ''
        }
      ]
    },
    '5-6': {
      tag: 'Ponencia 5.º y 6.º de Primaria (10–12 años)',
      title: 'Tu Escudo Digital en 5.º y 6.º',
      lead: 'Muchos ya tenéis móvil propio, grupos de WhatsApp o jugáis en línea. Aquí tienes las claves reales para disfrutar de Internet sin caer en trampas ni hacer daño a nadie.',
      slides: [
        {
          id: 's1',
          dotLabel: '1. Huella digital',
          color: '',
          title: 'Lo que subes deja huella (y pierde dueño)',
          subtitle: 'Piensa antes de publicar, enviar o reenviar una foto',
          cardsClass: 'cards-3',
          cards: [
            {
              tone: 'warn',
              title: '📸 «Solo era una foto para el grupo»',
              text: 'Aunque borres un mensaje o uses fotos que desaparecen, cualquiera puede hacer una captura de pantalla en un segundo y reenviarla fuera de tu control.'
            },
            {
              tone: 'alert',
              title: '📍 Pistas ocultas en tus fotos',
              text: 'El escudo del colegio, el portal de tu casa, la ubicación activada o anuncios de vacaciones dan demasiada información a desconocidos.'
            },
            {
              tone: 'good',
              title: '⏸️ Pausa antes de publicar',
              text: 'Pregúntate siempre: «¿Me gustaría que esta foto o comentario lo viera toda mi clase, mis profesores o mi familia dentro de 2 años?».'
            }
          ],
          rule: 'Privacidad por defecto: cuentas cerradas solo para amigos reales que conoces en persona, y ubicación desactivada en redes.',
          ruleTone: ''
        },
        {
          id: 's2',
          dotLabel: '2. Grupos y retos',
          color: 'teal',
          title: 'Grupos de WhatsApp, memes y retos virales',
          subtitle: 'Tu decisión en el grupo puede parar o agravar un problema',
          cardsClass: 'cards-2',
          cards: [
            {
              tone: 'alert',
              title: '💬 Cuando un grupo se vuelve tóxico',
              list: [
                'Hacer stickers o memes humillantes de un compañero NO es broma: es ciberacoso.',
                'Las apps de preguntas anónimas (como NGL) suelen usarse para insultar sin dar la cara.',
                'Reenviar una foto comprometida o burla te hace igual de responsable que quien la creó.'
              ]
            },
            {
              tone: 'good',
              title: '🛑 Corta la cadena y no sigas retos peligrosos',
              list: [
                'Si un reto viral te pide hacer algo peligroso para ganar «likes», pasa de largo.',
                'Si en un grupo empiezan a meterse con alguien: no reenvíes, no te rías y avisa a un adulto.',
                'Configura WhatsApp para que solo «Mis contactos» puedan meterte en grupos.'
              ]
            }
          ],
          rule: 'Quien reenvía un insulto o una foto sin permiso también hace daño. ¡Corta la cadena!',
          ruleTone: 'teal'
        },
        {
          id: 's3',
          dotLabel: '3. Engaños y estafas',
          color: 'coral',
          title: 'Perfiles falsos, juegos y robo de cuentas',
          subtitle: 'Cómo operan los engaños más frecuentes en Roblox, Fortnite y WhatsApp',
          cardsClass: 'cards-3',
          cards: [
            {
              tone: 'alert',
              title: '🎮 Chat en juegos y salto a privado',
              text: 'Desconfía de desconocidos que te regalan objetos virtuales, te piden pasar a Discord/WhatsApp en secreto o solicitan fotos tuyas.'
            },
            {
              tone: 'warn',
              title: '🔑 El timo del código de 6 dígitos',
              text: 'Si incluso un «amigo» te escribe diciendo «te ha llegado un SMS con un código por error, pásamelo», ¡es una trampa para robarte el WhatsApp!'
            },
            {
              tone: 'warn',
              title: '💎 «Robux, skins o cuentas gratis»',
              text: 'Los generadores de monedas gratis y sorteos milagrosos en TikTok solo buscan robar tu contraseña o los datos bancarios de casa.'
            }
          ],
          rule: 'Nunca compartas códigos que te lleguen por SMS, ni contraseñas, ni fotos íntimas con nadie.',
          ruleTone: 'amber'
        },
        {
          id: 's4',
          dotLabel: '4. Escudo y QR',
          color: 'amber',
          title: 'Tu escudo técnico y la trampa de los QR',
          subtitle: 'Dos QR iguales por fuera… y dos destinos muy distintos',
          customHtml: `
            <div class="cards-2" style="margin-bottom:0.9rem;">
              <div class="kid-card good">
                <h3>🔐 La «segunda llave» (2FA)</h3>
                <p>Una contraseña sola ya no basta (usa frases largas y distintas para cada sitio). Activa la <strong>verificación en dos pasos</strong> en WhatsApp, juegos y correo: aunque alguien adivine tu clave, sin tu PIN no podrá entrar.</p>
              </div>
              <div class="kid-card warn">
                <h3>🌙 Descanso y equilibrio</h3>
                <p>Las redes usan vídeos infinitos para engancharte. Fija horarios, silencia notificaciones por la noche y deja el móvil cargando fuera de tu habitación.</p>
              </div>
            </div>
            <div class="cards-2">
              <div class="kid-card" style="align-items:center;text-align:center;">
                <h3>Código QR A</h3>
                <img src="assets/qr-sorpresa.svg" alt="Código QR A" style="width:155px;height:155px;background:#fff;padding:6px;border-radius:12px;border:2px solid #cbd5e1;" />
                <div class="qr-demo-answer quiz-fb" style="background:#fef3c7;color:#92400e;">Lleva a la página broma del mapache (sorpresa.html). Sin vista previa de URL, ¡no se nota!</div>
              </div>
              <div class="kid-card" style="align-items:center;text-align:center;">
                <h3>Código QR B</h3>
                <img src="assets/qr-web.svg" alt="Código QR B" style="width:155px;height:155px;background:#fff;padding:6px;border-radius:12px;border:2px solid #cbd5e1;" />
                <div class="qr-demo-answer quiz-fb" style="background:#ccfbf1;color:#115e59;">Lleva a la web oficial de ciberseguridad. ¡Comprueba siempre el dominio antes de abrir!</div>
              </div>
            </div>
            <div style="margin-top:0.85rem;display:flex;justify-content:center;">
              <button type="button" class="btn-kid btn-kid-primary" id="kidsRevealQrBtn">Revelar destino de los QR</button>
            </div>
          `,
          rule: 'Antes de abrir un código QR o un enlace, mira siempre la dirección web completa que aparece en la pantalla.',
          ruleTone: 'amber'
        },
        {
          id: 's5',
          dotLabel: '5. Casos reales',
          color: 'purple',
          title: 'Reto en clase: ¿Qué harías tú si…?',
          subtitle: 'Cuatro situaciones que pasan de verdad en 5.º y 6.º de Primaria',
          quizzes: [
            {
              q: '1. Un amigo del instituto te escribe por WhatsApp: «Me he equivocado de móvil y te ha llegado un SMS con 6 números, pásamelo porfa».',
              opts: [
                { text: 'Se lo paso rápido porque es mi amigo', ok: false, fb: '¡Cuidado! Seguramente le han robado la cuenta a tu amigo y ahora van a por la tuya.' },
                { text: 'No se lo envío y le llamo para comprobarlo', ok: true, fb: '¡Acierto total! Los códigos SMS son personales e intransferibles.' }
              ]
            },
            {
              q: '2. Alguien mete en un grupo de clase una foto editada burlándose de una compañera.',
              opts: [
                { text: 'No la reenvío, guardo captura y aviso a un adulto', ok: true, fb: '¡Perfecto! Cortar la difusión y avisar ayuda a frenar el ciberacoso.' },
                { text: 'Se la paso solo a mi mejor amigo para comentarlo', ok: false, fb: 'Reenviarla —aunque sea a una sola persona— sigue ampliando el daño.' }
              ]
            },
            {
              q: '3. Un jugador simpático en Fortnite/Roblox te ofrece skins si habláis por Discord en privado sin tus padres.',
              opts: [
                { text: 'Rechazo, bloqueo y se lo cuento a mi familia', ok: true, fb: '¡Muy bien! Pedir secreto y saltar a otra app es una señal clara de engaño.' },
                { text: 'Acepto solo para conseguir el regalo y luego le borro', ok: false, fb: 'Nunca negocies con desconocidos que piden secretos: corta el contacto de raíz.' }
              ]
            },
            {
              q: '4. Recibes una amenaza o alguien te presiona para que envíes una foto tuya.',
              opts: [
                { text: 'Le envío lo que pide para que me deje en paz', ok: false, fb: '¡Error! Ceder ante un chantaje nunca lo frena; al revés, pide más.' },
                { text: 'No envío nada, guardo pruebas y pido ayuda (padres / 017 / ANAR)', ok: true, fb: '¡Exacto! No es tu culpa. Guardar capturas y pedir ayuda lo para.' }
              ]
            }
          ],
          rule: 'Si cometes un error o alguien te amenaza: no borres los chats (son pruebas) y pide ayuda al instante.',
          ruleTone: 'teal'
        },
        {
          id: 's6',
          dotLabel: '6. Vídeos y ayuda',
          color: 'teal',
          title: 'Vídeos para 5.º–6.º y líneas de ayuda',
          subtitle: '12 vídeos seleccionados sin contenido adulto, claros y útiles para vuestra edad',
          videos: [
            { id: 'KzahZqZPwLc', title: 'UN VÍDEO MUY ESPECIAL (Versión larga)', channel: 'AEPD', note: 'Animación para reflexionar antes de compartir imágenes.' },
            { id: '-x1-hdcF2TU', title: 'PLANAZO DE FIN DE SEMANA (Versión larga)', channel: 'AEPD', note: 'Riesgos de publicar tu ubicación y planes en redes.' },
            { id: 'fcVyk8XzUiw', title: 'Planta cara al ciberacoso', channel: 'IS4K (INCIBE)', note: 'Cómo frenar el acoso entre compañeros en Internet.' },
            { id: 'eaItVLst-oM', title: 'Decálogo por la ciberconvivencia positiva', channel: 'PantallasAmigas', note: 'Diez claves de respeto en grupos y redes.' },
            { id: 'qkDvoSqNkxc', title: 'Cuidado de la imagen y la privacidad', channel: 'PantallasAmigas', note: 'Proteger tu imagen y la de los demás.' },
            { id: 'MXf-YGQr6jI', title: '¿Tienes privacidad de verdad en las redes sociales?', channel: 'PantallasAmigas', note: 'Por qué incluso en cuentas privadas hay que pensar antes de subir.' },
            { id: 'xvBB_MqkRgA', title: 'Ciber Grooming en Internet', channel: 'PantallasAmigas', note: 'Corto animado sobre perfiles falsos de desconocidos.' },
            { id: 'Hhi1M6lnnXI', title: 'Cita a ciegas: el engaño en las redes sociales', channel: 'Red Magisterial', note: 'Por qué no debemos fiarnos de identidades desconocidas online.' },
            { id: 'UrrQaeUKcas', title: '¿Cuántos amigos de verdad tienes?', channel: 'CULTURA NOVA', note: 'Amistades reales frente a contactos en redes.' },
            { id: '4ZMVoDXIVuo', title: 'Tu vida en las redes sociales tiene público', channel: 'Campaña educativa', note: 'Privacidad, huella digital y quién ve realmente lo que compartes.' },
            { id: 'wcVCaC5b3do', title: 'Verificación en dos pasos: la segunda llave', channel: 'Ciber sin Jerga', note: 'Cómo proteger tus cuentas con una segunda llave.' },
            { id: 'lsQO5k_AQaw', title: 'Así te roban el WhatsApp con un código', channel: 'Ojo Estafa', note: 'El truco del código SMS de 6 dígitos que nunca debes pasar.' }
          ],
          rule: 'Si necesitas hablar con expertos gratis y sin que nadie te juzgue: INCIBE 017 y Teléfono ANAR para menores 900 20 20 10 (24 horas).',
          ruleTone: ''
        }
      ]
    }
  };

  let currentCycle = window.location.hash === '#5-6' ? '5-6' : '3-4';
  let slideMode = true; // Modo presentación paso a paso activado por defecto para clase
  let activeSlideIndex = 0;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderVideoCard(v) {
    return `
      <article class="vid-card">
        <div class="vid-thumb">
          <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/hqdefault.jpg" alt="${escapeHtml(v.title)}" loading="lazy" />
          <button type="button" class="vid-play" data-play-video="${escapeHtml(v.id)}" data-video-title="${escapeHtml(v.title)}" aria-label="Ver ${escapeHtml(v.title)}">
            <span class="vid-play-circle" aria-hidden="true">▶</span>
          </button>
        </div>
        <div class="vid-body">
          <span class="vid-channel">${escapeHtml(v.channel)}</span>
          <h4 class="vid-title">${escapeHtml(v.title)}</h4>
          <p style="font-size:0.84rem;color:var(--muted);margin:0;">${escapeHtml(v.note)}</p>
          <div class="vid-actions">
            <button type="button" class="btn-kid btn-kid-primary" data-play-video="${escapeHtml(v.id)}" data-video-title="${escapeHtml(v.title)}">Ver aquí ▶</button>
            <a href="https://www.youtube.com/watch?v=${escapeHtml(v.id)}" target="_blank" rel="noopener noreferrer" class="btn-kid btn-kid-outline">YouTube ↗</a>
          </div>
        </div>
      </article>`;
  }

  function renderSlideContent(slide, idx) {
    let bodyHtml = '';

    if (slide.cards) {
      bodyHtml = `
        <div class="${escapeHtml(slide.cardsClass)}">
          ${slide.cards
            .map(
              (c) => `
            <article class="kid-card ${escapeHtml(c.tone || '')}">
              <h3>${escapeHtml(c.title)}</h3>
              ${c.text ? `<p>${escapeHtml(c.text)}</p>` : ''}
              ${c.list ? `<ul class="kid-list">${c.list.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
            </article>`
            )
            .join('')}
        </div>`;
    } else if (slide.customHtml) {
      bodyHtml = slide.customHtml;
    } else if (slide.quizzes) {
      bodyHtml = `
        <div class="quiz-grid">
          ${slide.quizzes
            .map(
              (qz, qIdx) => `
            <div class="quiz-card" data-qidx="${qIdx}">
              <h4>${escapeHtml(qz.q)}</h4>
              <div class="quiz-btns">
                ${qz.opts
                  .map(
                    (o, oIdx) => `
                  <button type="button" class="quiz-opt" data-slide-idx="${idx}" data-qidx="${qIdx}" data-oidx="${oIdx}">
                    ${escapeHtml(o.text)}
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="quiz-fb" id="qfb-${idx}-${qIdx}"></div>
            </div>`
            )
            .join('')}
        </div>`;
    } else if (slide.videos) {
      bodyHtml = `<div class="cards-3">${slide.videos.map(renderVideoCard).join('')}</div>`;
    }

    return `
      <section class="slide-section ${slideMode && idx !== activeSlideIndex ? 'hidden-slide' : ''}" data-slide-index="${idx}">
        <div class="slide-header">
          <div class="slide-num ${escapeHtml(slide.color)}">${idx + 1}</div>
          <div>
            <h2>${escapeHtml(slide.title)}</h2>
            <p class="slide-subtitle">${escapeHtml(slide.subtitle)}</p>
          </div>
        </div>
        ${bodyHtml}
        ${slide.rule ? `<div class="big-rule ${escapeHtml(slide.ruleTone || '')}">${escapeHtml(slide.rule)}</div>` : ''}
      </section>`;
  }

  function renderAll() {
    const data = CYCLES[currentCycle];

    // Switcher activo
    document.querySelectorAll('.cycle-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cycle === currentCycle);
    });

    // Hero adaptado
    const hero = document.getElementById('kidsHero');
    hero.className = `kids-hero cycle-${currentCycle}`;
    document.getElementById('heroTag').textContent = data.tag;
    document.getElementById('heroTitle').textContent = data.title;
    document.getElementById('heroLead').textContent = data.lead;

    // Botón modo diapositiva vs vista completa
    const viewBtn = document.getElementById('toggleViewModeBtn');
    viewBtn.textContent = slideMode ? 'Ver todo junto' : 'Modo diapositivas';
    viewBtn.classList.toggle('active', slideMode);

    // Barra de navegación por pasos
    const dots = document.getElementById('slideDots');
    dots.innerHTML = data.slides
      .map(
        (s, i) => `
      <button type="button" class="slide-dot ${i === activeSlideIndex ? 'active' : ''}" data-goto="${i}">
        ${escapeHtml(s.dotLabel)}
      </button>`
      )
      .join('');

    document.getElementById('slideArrows').style.display = slideMode ? 'flex' : 'none';
    document.getElementById('prevSlideBtn').disabled = activeSlideIndex === 0;
    document.getElementById('nextSlideBtn').disabled = activeSlideIndex === data.slides.length - 1;

    // Slides
    document.getElementById('slidesContainer').innerHTML = data.slides.map(renderSlideContent).join('');
  }

  // Modal de vídeo
  const modal = document.getElementById('videoModal');
  function openVideo(id, title) {
    document.getElementById('videoModalTitle').textContent = title;
    document.getElementById('videoModalBody').innerHTML = `
      <div class="iframe-wrap">
        <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div style="margin-top:0.75rem;display:flex;justify-content:flex-end;">
        <a href="https://www.youtube.com/watch?v=${escapeHtml(id)}" target="_blank" rel="noopener noreferrer" class="btn-kid btn-kid-primary">Abrir en YouTube ↗</a>
      </div>`;
    modal.classList.add('open');
  }

  function closeVideo() {
    modal.classList.remove('open');
    document.getElementById('videoModalBody').innerHTML = '';
  }

  // Eventos
  document.querySelector('.cycle-switcher').addEventListener('click', (e) => {
    const btn = e.target.closest('.cycle-btn');
    if (!btn) return;
    currentCycle = btn.dataset.cycle;
    activeSlideIndex = 0;
    history.replaceState(null, '', `#${currentCycle}`);
    renderAll();
  });

  document.getElementById('toggleViewModeBtn').addEventListener('click', () => {
    slideMode = !slideMode;
    renderAll();
  });

  document.getElementById('slideDots').addEventListener('click', (e) => {
    const dot = e.target.closest('.slide-dot');
    if (!dot) return;
    const idx = Number(dot.dataset.goto);
    activeSlideIndex = idx;
    if (!slideMode) {
      const target = document.querySelector(`[data-slide-index="${idx}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
    renderAll();
  });

  document.getElementById('prevSlideBtn').addEventListener('click', () => {
    if (activeSlideIndex > 0) {
      activeSlideIndex -= 1;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  document.getElementById('nextSlideBtn').addEventListener('click', () => {
    const max = CYCLES[currentCycle].slides.length - 1;
    if (activeSlideIndex < max) {
      activeSlideIndex += 1;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('open')) {
      if (e.key === 'Escape') closeVideo();
      return;
    }
    if (!slideMode) return;
    const max = CYCLES[currentCycle].slides.length - 1;
    if (e.key === 'ArrowRight' && activeSlideIndex < max) {
      activeSlideIndex += 1;
      renderAll();
    } else if (e.key === 'ArrowLeft' && activeSlideIndex > 0) {
      activeSlideIndex -= 1;
      renderAll();
    }
  });

  document.getElementById('slidesContainer').addEventListener('click', (e) => {
    // Demo QR
    if (e.target.id === 'kidsRevealQrBtn') {
      document.querySelectorAll('.qr-demo-answer').forEach((el) => {
        el.style.display = el.style.display === 'block' ? 'none' : 'block';
      });
      return;
    }

    // Juego interactivo
    const optBtn = e.target.closest('.quiz-opt');
    if (optBtn) {
      const sIdx = Number(optBtn.dataset.slideIdx);
      const qIdx = Number(optBtn.dataset.qidx);
      const oIdx = Number(optBtn.dataset.oidx);
      const qz = CYCLES[currentCycle].slides[sIdx].quizzes[qIdx];
      const chosen = qz.opts[oIdx];

      const card = optBtn.closest('.quiz-card');
      card.querySelectorAll('.quiz-opt').forEach((b, i) => {
        b.classList.remove('correct', 'wrong');
        if (i === oIdx) b.classList.add(qz.opts[i].ok ? 'correct' : 'wrong');
      });

      const fb = document.getElementById(`qfb-${sIdx}-${qIdx}`);
      fb.style.display = 'block';
      fb.style.background = chosen.ok ? '#dcfce7' : '#fee2e2';
      fb.style.color = chosen.ok ? '#14532d' : '#7f1d1d';
      fb.textContent = chosen.fb;
      return;
    }

    // Vídeo
    const playBtn = e.target.closest('[data-play-video]');
    if (playBtn) {
      openVideo(playBtn.dataset.playVideo, playBtn.dataset.videoTitle);
    }
  });

  document.getElementById('closeVideoModal').addEventListener('click', closeVideo);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideo();
  });

  renderAll();
})();
