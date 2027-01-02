(() => {
  const orb = scene.querySelector('.orb');
  const image = orb.querySelector('img');
  const light = document.querySelector('#light');
  const dust = document.querySelector('#dust');
  const ctx = dust.getContext('2d');
  const motion = document.querySelector('.motion');
  const pointer = { x: 0, y: 0 };
  let x = 0, y = 0;
  let pulse = 0;
  let scrollProgress = 0;
  let angle = 0;
  let hue = 0;
  let elapsed = 0;
  let last = 0;
  let frame;
  let visible = false;
  let paused = reducedMotion.matches;
  let drawLight;

  // Keep the original image as the fallback for file previews and devices without WebGL.
  function setupLight() {
    if (location.protocol === 'file:') return;
    const gl = light.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;
    const program = gl.createProgram();
    function attach(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, `
      attribute vec2 position;
      varying vec2 uv;
      void main() {
        uv = position * vec2(0.5, -0.5);
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `);
    attach(gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D art;
      uniform float time, impulse, phase;
      uniform vec2 pointer;
      varying vec2 uv;
      void main() {
        float r = length(uv);
        float reach = 1.0 - smoothstep(0.28, 0.49, r);
        vec2 d = uv - pointer;
        float wave = sin(14.0 * r - time + phase);
        float twist = (wave * 0.14 + impulse * 0.58) * reach;
        twist += 0.14 * exp(-dot(d, d) * 28.0) * sin(time * 1.4);
        vec2 p = mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * uv;
        p += reach * 0.015 * sin(p.yx * 12.0 + vec2(time, -time));
        vec3 color = texture2D(art, p + 0.5).rgb;
        float glint = 0.11 * sin(p.y * 10.0 + p.x * 8.0 - time * 2.0);
        gl_FragColor = vec4(color * (1.0 + glint + impulse * 0.25), 1.0);
      }
    `);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
      gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE);
    }
    const time = gl.getUniformLocation(program, 'time');
    const impulse = gl.getUniformLocation(program, 'impulse');
    const phase = gl.getUniformLocation(program, 'phase');
    const cursor = gl.getUniformLocation(program, 'pointer');
    drawLight = () => {
      gl.viewport(0, 0, light.width, light.height);
      gl.uniform1f(time, elapsed * 0.8);
      gl.uniform1f(impulse, pulse);
      gl.uniform1f(phase, angle);
      gl.uniform2f(cursor, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    paint();
    orb.classList.add('rendering');
  }
  light.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    drawLight = null;
    orb.classList.remove('rendering');
  });
  light.addEventListener('webglcontextrestored', setupLight);
  image.decode().then(setupLight).catch(() => orb.classList.remove('rendering'));

  const sparks = Array.from({length: 350}, () => ({
    phase: Math.random() * 2 * Math.PI,
    radius: 0.33 + Math.random() * 0.15,
    speed: 0.035 + Math.random() * 0.12,
    size: Math.random() * 1.6 + 0.6
  }));
  function paint() {
    const size = dust.width;
    const expansion = 1 + scrollProgress * .65;
    ctx.clearRect(0, 0, size, size);
    sparks.forEach(spark => {
      const a = spark.phase + elapsed * spark.speed + angle * 0.3;
      const radius = (spark.radius + 0.03 * Math.sin(a * 3 + elapsed) + pulse * 0.045) * expansion;
      ctx.globalAlpha = 0.38 + 0.34 * Math.sin(20 * a + elapsed);
      ctx.fillRect(size * (0.5 + Math.cos(a) * radius), size * (0.5 + Math.sin(a) * radius), spark.size, spark.size);
    });
    const rotation = angle + Math.sin(elapsed * .4) * .06 + x * .17 + scrollProgress;
    const scale = 1 - pulse * .1 - scrollProgress * .22;
    orb.style.transform = `translate(${x * 5}%, ${y * 5}%) rotate(${rotation}rad) scale(${scale})`;
    orb.style.setProperty('--hue', hue + 'deg');
    drawLight?.();
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;
    const approach = 1 - Math.exp(-dt * 6);
    scrollProgress += (Math.min(1, Math.max(0, window.scrollY / innerHeight)) - scrollProgress) * approach;
    x += (pointer.x - x) * approach;
    y += (pointer.y - y) * approach;
    pulse *= 1 - approach;
    angle += (current * .65 - angle) * approach;
    hue += (specialists[current].hue - hue) * approach;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    if (paused) {
      scrollProgress = pulse = 0;
      angle = current * .65;
      hue = specialists[current].hue;
      paint();
    }
    const label = paused ? 'Ativar animação' : 'Pausar animação';
    motion.title = label;
    motion.setAttribute('aria-label', label);
    motion.querySelector('path').setAttribute('d', paused ? 'M7 5v14l11-7z' : 'M9 5v14M15 5v14');
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => {
    const resolution = Math.min(1152, Math.round(scene.clientWidth * devicePixelRatio));
    light.width = light.height = resolution;
    dust.width = dust.height = Math.round(resolution * 1.14);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    paint();
  }).observe(scene);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(scene);
  scene.addEventListener('pointermove', event => {
    const bounds = scene.getBoundingClientRect();
    pointer.x = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointer.y = (event.clientY - bounds.top) / bounds.height - 0.5;
  });
  scene.addEventListener('pointerleave', () => { pointer.x = pointer.y = 0; });
  scene.addEventListener('specialistchange', () => {
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    if (paused || !visible) {
      angle = current * .65;
      hue = specialists[current].hue;
      pulse = 0;
      paint();
    } else {
      pulse = 1;
    }
  });
  motion.onclick = () => {
    paused = !paused;
    syncAnimation();
  };
  reducedMotion.onchange = () => {
    paused = reducedMotion.matches;
    syncAnimation();
  };
  document.addEventListener('visibilitychange', syncAnimation);
})();
