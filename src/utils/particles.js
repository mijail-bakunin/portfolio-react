export class SphereParticle {
  constructor(theme = 'dark') {
    const sphereRadius = 150;
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos((Math.random() * 2) - 1);
    this.ox = sphereRadius * Math.sin(phi) * Math.cos(theta);
    this.oy = sphereRadius * Math.sin(phi) * Math.sin(theta);
    this.oz = sphereRadius * Math.cos(phi);
    this.x = this.ox; this.y = this.oy; this.z = this.oz;
    this.vx = 0; this.vy = 0; this.vz = 0;
    
    const gray = theme === 'light' 
      ? Math.floor(Math.random() * 100 + 20)  
      : Math.floor(Math.random() * 100 + 50); 
      
    this.color = `rgb(${gray},${gray},${gray})`;
    this.targetX = 0; this.targetY = 0; this.targetZ = 0;
    this.projX = 0; this.projY = 0; this.projScale = 0;
  }
  
  project(centerX, centerY) {
    const FOCAL_LENGTH = 350;
    const scale = FOCAL_LENGTH / (FOCAL_LENGTH + this.z);
    this.projX = this.x * scale + centerX;
    this.projY = this.y * scale + centerY;
    this.projScale = scale;
  }

  update(dispersalFactor, rotationY, mouse, animationState) {
    const sphereRadius = 150;
    const MAX_DISPERSAL = 250;
    const friction = 0.92; 
    
    const baseForceFactor = 0.01;
    const cosY = Math.cos(rotationY);
    const sinY = Math.sin(rotationY);
    const rotatedX = this.ox * cosY + this.oz * sinY;
    const rotatedZ = -this.ox * sinY + this.oz * cosY;
    const dispersalVecX = (rotatedX / sphereRadius) * MAX_DISPERSAL * dispersalFactor;
    const dispersalVecY = (this.oy / sphereRadius) * MAX_DISPERSAL * dispersalFactor;
    const dispersalVecZ = (rotatedZ / sphereRadius) * MAX_DISPERSAL * dispersalFactor;
    const sphereTargetX = rotatedX + dispersalVecX;
    const sphereTargetY = this.oy + dispersalVecY;
    const sphereTargetZ = rotatedZ + dispersalVecZ;
    
    this.vx += (sphereTargetX - this.x) * baseForceFactor;
    this.vy += (sphereTargetY - this.y) * baseForceFactor;
    this.vz += (sphereTargetZ - this.z) * baseForceFactor;

    if (animationState === 'morphing') {
      const morphForceFactor = 0.025;
      this.vx += (this.targetX - this.x) * morphForceFactor;
      this.vy += (this.targetY - this.y) * morphForceFactor;
      this.vz += (this.targetZ - this.z) * morphForceFactor;
    }
    
    if (mouse.isOver) {
      const dxMouse = this.projX - mouse.x;
      const dyMouse = this.projY - mouse.y;
      const distSq = dxMouse * dxMouse + dyMouse * dyMouse;
      
      if (distSq < 100 * 100) {
        const distMouse = Math.sqrt(distSq);
        const force = (100 - distMouse) * 0.05;
        const angle = Math.atan2(dyMouse, dxMouse);
        this.vx += Math.cos(angle) * force;
        this.vy += Math.sin(angle) * force;
      }
    }

    this.vx *= friction;
    this.vy *= friction;
    this.vz *= friction;
    this.x += this.vx;
    this.y += this.vy;
    this.z += this.vz;
  }

  draw(ctx) {
    if (this.projScale > 0) {
      const size = this.projScale * 2;
      const opacity = Math.min(Math.max(this.projScale, 0.1), 0.8);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.projX, this.projY, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export class DustParticle {
  constructor(width, height, theme = 'dark') {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.2;
    this.vy = (Math.random() - 0.5) * 0.2;
    this.size = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.2 + 0.1;
    
    // Color de las partículas de polvo diferente para cada tema
    const gray = theme === 'light' ? 100 : 150;
    this.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${this.opacity})`;
  }
  
  update(width, height) { 
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
  }
  
  draw(ctx) {
    ctx.fillStyle = this.fillStyle;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
