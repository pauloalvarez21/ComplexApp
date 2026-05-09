// src/core/parser.ts
import { Complex } from './complex';

/**
 * Evalúa expresiones matemáticas simples de forma segura.
 * Soporta: +, -, *, /, (), pi
 */
function safeMathEval(expr: string): number {
  const clean = expr.replace(/\s+/g, '');
  // Solo permite caracteres seguros para evitar inyección de código
  if (!/^[\d\.\+\-\*\/\(\)]+$/.test(clean)) {
    return parseFloat(expr);
  }
  try {
    // Evaluación segura en JS/Hermes
    return new Function(`return ${clean}`)();
  } catch {
    return parseFloat(expr);
  }
}

export function parseComplex(input: string): Complex {
  let s = input.trim().toLowerCase().replace(/\s+/g, '');
  if (!s) throw new Error('Entrada vacía');

  // Normalización de símbolos comunes
  s = s.replace(/j/g, 'i').replace(/π/gi, 'pi').replace(/<|angle/gi, '∠');

  // 🔹 1. Formato Polar: r∠θ  (ej: 5∠60, 3∠pi/4deg)
  if (s.includes('∠')) {
    const [rStr, thetaStr] = s.split('∠');
    const isDeg = thetaStr.endsWith('deg') || thetaStr.endsWith('°');
    const thetaRaw = isDeg ? thetaStr.replace(/deg|°/g, '') : thetaStr;
    
    const r = parseFloat(rStr);
    let theta = safeMathEval(thetaRaw.replace(/pi/gi, String(Math.PI)));
    
    if (Number.isNaN(r) || Number.isNaN(theta)) throw new Error('Formato polar inválido');
    if (isDeg) theta *= Math.PI / 180;
    
    return new Complex(r * Math.cos(theta), r * Math.sin(theta));
  }

  // 🔹 2. Formato Exponencial: re^(iθ)  (ej: 2e^(i*pi/3), 1.5e^i45deg)
  const expMatch = s.match(/^([+-]?\d*\.?\d+)?e\^\(?i\*?([^)]+)\)?$/);
  if (expMatch) {
    const r = expMatch[1] ? parseFloat(expMatch[1]) : 1;
    let thetaStr = expMatch[2];
    const isDeg = thetaStr.endsWith('deg') || thetaStr.endsWith('°');
    const thetaRaw = isDeg ? thetaStr.replace(/deg|°/g, '') : thetaStr;
    
    let theta = safeMathEval(thetaRaw.replace(/pi/gi, String(Math.PI)));
    if (Number.isNaN(r) || Number.isNaN(theta)) throw new Error('Formato exponencial inválido');
    if (isDeg) theta *= Math.PI / 180;
    
    return new Complex(r * Math.cos(theta), r * Math.sin(theta));
  }

  // 🔹 3. Formato Rectangular: a+bi, a-bi, bi, a
  if (s.endsWith('i')) {
    let coeff = s.slice(0, -1);
    if (coeff === '' || coeff === '+') coeff = '1';
    if (coeff === '-') coeff = '-1';
    return new Complex(0, parseFloat(coeff));
  }

  // a+bi o a-bi (parte real opcional)
  const rectMatch = s.match(/^([+-]?\d*\.?\d*)?([+-]\d*\.?\d*)i$/);
  if (rectMatch) {
    const reStr = rectMatch[1] || '0';
    let imStr = rectMatch[2];
    if (imStr === '+') imStr = '1';
    if (imStr === '-') imStr = '-1';
    return new Complex(parseFloat(reStr), parseFloat(imStr));
  }

  // Solo número real
  const re = parseFloat(s);
  if (!Number.isNaN(re)) return new Complex(re, 0);

  throw new Error('Formato no reconocido. Use: a+bi, r∠θ, o re^(iθ)');
}