import { format } from "vitest/internal/browser"

export function longestWord(a, b) {
  if (a.trim().length > b.trim().length) return a
  return b
}

export function isPrime(num) {
  if (typeof num !== 'number') throw new Error("input not a number")
  if (!Number.isInteger(num)) return false
  if (num <= 1) return false
  
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false
  }
  return true
}