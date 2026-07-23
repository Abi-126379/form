/* =========================================================
   Enquiry Form — starry night mountain theme
   ========================================================= */
:root{
  --sky-top: #2a1250;
  --sky-mid: #5b2f8f;
  --sky-low: #9163c9;
  --mountain-back: #4a2e78;
  --mountain-front: #3a2166;
  --forest-1: #2c1a53;
  --forest-2: #221345;
  --text: #ffffff;
  --text-dim: rgba(255,255,255,0.65);
  --line: rgba(255,255,255,0.45);
  --line-strong: rgba(255,255,255,0.95);
  --danger: #ff8a8a;
  --font: 'Poppins', sans-serif;
}

*,*::before,*::after{ box-sizing: border-box; }

body{
  margin: 0;
  min-height: 100vh;
  font-family: var(--font);
  color: var(--text);
  background: var(--sky-top);
  overflow-x: hidden;
}

/* =========================================================
   Night sky scene
   ========================================================= */
.scene{
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.sky{
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg,
    var(--sky-top) 0%,
    var(--sky-mid) 45%,
    var(--sky-low) 68%,
    var(--mountain-back) 100%
  );
}

.glow{
  position: absolute;
  top: 8%;
  left: 50%;
  width: 700px;
  height: 700px;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(200,150,255,0.35) 0%, transparent 70%);
  filter: blur(10px);
}

/* Stars */
.stars{ position: absolute; inset: 0; }

.star{
  position: absolute;
  background: #fff;
  border-radius: 50%;
  animation: twinkle 3.5s ease-in-out infinite;
}

.star--sparkle{
  background: transparent;
  border-radius: 0;
}
.star--sparkle::before,
.star--sparkle::after{
  content: '';
  position: absolute;
  top: 50%; left: 50%;
  background: #fff;
  transform: translate(-50%,-50%);
}
.star--sparkle::before{ width: 100%; height: 14%; }
.star--sparkle::after{ width: 14%; height: 100%; }

@keyframes twinkle{
  0%,100%{ opacity: 0.3; transform: scale(0.85); }
  50%    { opacity: 1;   transform: scale(1.15); }
}

/* Mountains */
.mountains{
  position: absolute;
  left: 0;
  width: 100%;
}
.mountains--back{
  bottom: 90px;
  height: 42vh;
  z-index: 1;
}
.mountains--back polygon{ fill: var(--mountain-back); opacity: 0.85; }

.mountains--front{
  bottom: 60px;
  height: 34vh;
  z-index: 2;
}
.mountains--front polygon{ fill: var(--mountain-front); }

/* Forest (generated pine silhouette) */
.forest{
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 130px;
  z-index: 3;
}

.tree{
  position: absolute;
  bottom: 0;
  width: 0;
  height: 0;
  border-left: solid transparent;
  border-right: solid transparent;
  border-bottom-style: solid;
}

/* =========================================================
   Layout
   ========================================================= */
.wrap{
  position: relative;
  z-index: 5;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
}

/* =========================================================
   Glass outline card
   ========================================================= */
.card{
  width: 100%;
  max-width: 460px;
  background: rgba(255,255,255,0.035);
  border: 1.5px solid rgba(255,255,255,0.55);
  border-radius: 14px;
  padding: 44px 40px;
  backdrop-filter: blur(2px);
  opacity: 0;
  animation: fadeIn 0.6s ease forwards;
}

@keyframes fadeIn{
  from{ opacity: 0; transform: translateY(10px); }
  to{ opacity: 1; transform: translateY(0); }
}

.title{
  margin: 0 0 32px;
  text-align: center;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

/* Form */
.form{ display: flex; flex-direction: column; gap: 26px; }

.field label{
  display: block;
  margin-bottom: 6px;
  font-size: 15px;
  font-weight: 400;
  color: var(--text);
}

.field input,
.field textarea{
  width: 100%;
  padding: 4px 0 10px;
  font-family: var(--font);
  font-size: 15px;
  color: var(--text);
  background: transparent;
  border: none;
  border-bottom: 1.5px solid var(--line);
  outline: none;
  resize: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.field textarea{ min-height: 60px; }

.field input:focus,
.field textarea:focus{
  border-bottom-color: var(--line-strong);
  box-shadow: 0 1px 0 0 var(--line-strong);
}

/* Error */
.field__error{
  margin: 6px 0 0;
  font-size: 12px;
  color: var(--danger);
  display: none;
}
.field.is-invalid input,
.field.is-invalid textarea{ border-bottom-color: var(--danger); }
.field.is-invalid .field__error{ display: block; }
.field.is-invalid{ animation: shake 0.4s ease; }

@keyframes shake{
  20%,60%{ transform: translateX(-4px); }
  40%,80%{ transform: translateX(4px); }
}

/* Submit button — white pill, matches reference */
.btn-submit{
  margin-top: 6px;
  padding: 14px 20px;
  border: none;
  border-radius: 30px;
  background: #ffffff;
  color: #2a1250;
  font-family: var(--font);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.btn-submit:hover{
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -8px rgba(255,255,255,0.5);
}
.btn-submit:active{ transform: scale(0.98); }

.btn__spinner{
  display: none;
  width: 14px; height: 14px;
  border: 2px solid rgba(42,18,80,0.25);
  border-top-color: #2a1250;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
.btn-submit.is-loading .btn__text{ opacity: 0.75; }
.btn-submit.is-loading .btn__spinner{ display: inline-block; }
.btn-submit.is-loading{ pointer-events: none; }

@keyframes spin{ to{ transform: rotate(360deg); } }

/* Reset line — matches the "Don't have an account? Register" style */
.reset-line{
  margin: 18px 0 0;
  text-align: center;
  font-size: 13.5px;
  color: var(--text-dim);
}
.reset-line a{
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  margin-left: 4px;
}
.reset-line a:hover{ text-decoration: underline; }

/* Success message */
.success{
  display: none;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  padding: 12px 14px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.35);
  border-radius: 10px;
  font-size: 13.5px;
  color: #fff;
}
.success.is-visible{ display: flex; animation: fadeIn 0.4s ease; }
.success__icon{
  width: 20px; height: 20px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #fff;
  color: #2a1250;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px;
}
.success p{ margin: 0; }

/* =========================================================
   Responsive
   ========================================================= */
@media (max-width: 500px){
  .card{ padding: 34px 26px; }
  .title{ font-size: 26px; }
}

@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible,
a:focus-visible{
  outline: 2px solid #fff;
  outline-offset: 3px;
}
