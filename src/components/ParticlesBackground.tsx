import React, { useEffect, useRef } from 'react';

const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let boids: Boid[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Vector helper
    class Vector {
      x: number;
      y: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
      }

      add(v: Vector) {
        this.x += v.x;
        this.y += v.y;
      }

      sub(v: Vector) {
        this.x -= v.x;
        this.y -= v.y;
      }

      mult(n: number) {
        this.x *= n;
        this.y *= n;
      }

      div(n: number) {
        this.x /= n;
        this.y /= n;
      }

      mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }

      normalize() {
        const m = this.mag();
        if (m !== 0) {
          this.div(m);
        }
      }

      limit(max: number) {
        if (this.mag() > max) {
          this.normalize();
          this.mult(max);
        }
      }

      static dist(v1: Vector, v2: Vector) {
        const dx = v1.x - v2.x;
        const dy = v1.y - v2.y;
        return Math.sqrt(dx * dx + dy * dy);
      }
    }

    class Boid {
      position: Vector;
      velocity: Vector;
      acceleration: Vector;
      maxForce: number;
      maxSpeed: number;
      r: number;

      constructor(x: number, y: number) {
        this.position = new Vector(x, y);
        // Random velocity
        const angle = Math.random() * Math.PI * 2;
        this.velocity = new Vector(Math.cos(angle), Math.sin(angle));
        this.acceleration = new Vector(0, 0);
        this.r = 3.0;
        this.maxSpeed = 3;    // Maximum speed
        this.maxForce = 0.05; // Maximum steering force
      }

      run(boids: Boid[]) {
        this.flock(boids);
        this.update();
        this.borders();
        this.render();
      }

      applyForce(force: Vector) {
        this.acceleration.add(force);
      }

      flock(boids: Boid[]) {
        const sep = this.separate(boids);   // Separation
        const ali = this.align(boids);      // Alignment
        const coh = this.cohesion(boids);   // Cohesion

        // Arbitrary weights
        sep.mult(1.5);
        ali.mult(1.0);
        coh.mult(1.0);

        this.applyForce(sep);
        this.applyForce(ali);
        this.applyForce(coh);
      }

      update() {
        this.velocity.add(this.acceleration);
        this.velocity.limit(this.maxSpeed);
        this.position.add(this.velocity);
        this.acceleration.mult(0); // Reset accelertion to 0 each cycle
      }

      seek(target: Vector) {
        const desired = new Vector(target.x - this.position.x, target.y - this.position.y);
        desired.normalize();
        desired.mult(this.maxSpeed);

        const steer = new Vector(desired.x - this.velocity.x, desired.y - this.velocity.y);
        steer.limit(this.maxForce);
        return steer;
      }

      render() {
        if (!ctx) return;
        const theta = Math.atan2(this.velocity.y, this.velocity.x) + Math.PI / 2;

        ctx.save();
        ctx.translate(this.position.x, this.position.y);
        ctx.rotate(theta);

        // Draw a bird-like shape (chevron)
        ctx.beginPath();
        ctx.moveTo(0, -this.r * 2);
        ctx.lineTo(-this.r, this.r * 2);
        ctx.lineTo(0, this.r);
        ctx.lineTo(this.r, this.r * 2);
        ctx.closePath();

        ctx.fillStyle = 'rgba(100, 116, 139, 0.6)'; // Slate-500 with opacity
        ctx.fill();

        ctx.restore();
      }

      borders() {
        if (this.position.x < -this.r) this.position.x = canvas!.width + this.r;
        if (this.position.y < -this.r) this.position.y = canvas!.height + this.r;
        if (this.position.x > canvas!.width + this.r) this.position.x = -this.r;
        if (this.position.y > canvas!.height + this.r) this.position.y = -this.r;
      }

      separate(boids: Boid[]) {
        const desiredseparation = 25.0;
        const steer = new Vector(0, 0);
        let count = 0;

        for (const other of boids) {
          const d = Vector.dist(this.position, other.position);
          if ((d > 0) && (d < desiredseparation)) {
            const diff = new Vector(this.position.x - other.position.x, this.position.y - other.position.y);
            diff.normalize();
            diff.div(d); // Weight by distance
            steer.add(diff);
            count++;
          }
        }

        if (count > 0) {
          steer.div(count);
        }

        if (steer.mag() > 0) {
          steer.normalize();
          steer.mult(this.maxSpeed);
          steer.sub(this.velocity);
          steer.limit(this.maxForce);
        }
        return steer;
      }

      align(boids: Boid[]) {
        const neighbordist = 50;
        const sum = new Vector(0, 0);
        let count = 0;
        for (const other of boids) {
          const d = Vector.dist(this.position, other.position);
          if ((d > 0) && (d < neighbordist)) {
            sum.add(other.velocity);
            count++;
          }
        }
        if (count > 0) {
          sum.div(count);
          sum.normalize();
          sum.mult(this.maxSpeed);
          const steer = new Vector(sum.x - this.velocity.x, sum.y - this.velocity.y);
          steer.limit(this.maxForce);
          return steer;
        } else {
          return new Vector(0, 0);
        }
      }

      cohesion(boids: Boid[]) {
        const neighbordist = 50;
        const sum = new Vector(0, 0);
        let count = 0;
        for (const other of boids) {
          const d = Vector.dist(this.position, other.position);
          if ((d > 0) && (d < neighbordist)) {
            sum.add(other.position);
            count++;
          }
        }
        if (count > 0) {
          sum.div(count);
          return this.seek(sum);
        } else {
          return new Vector(0, 0);
        }
      }
    }

    const init = () => {
      boids = [];
      // Create a reasonable number of boids based on screen size
      const numberOfBoids = Math.min(200, Math.floor((canvas.width * canvas.height) / 10000));
      for (let i = 0; i < numberOfBoids; i++) {
        boids.push(new Boid(Math.random() * canvas.width, Math.random() * canvas.height));
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const boid of boids) {
        boid.run(boids);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', () => {
      resizeCanvas();
      init();
    });

    resizeCanvas();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full -z-0 pointer-events-none opacity-60"
    />
  );
};

export default ParticlesBackground;
