import { describe, it, expect } from 'vitest'
import { calculateWeeksBack, calculate14WeeksBack, calculate15WeeksBack, calculateWeekRange } from '../utils/weekCalculation.js'
import { startOfWeek, endOfWeek, eachWeekOfInterval } from 'date-fns'

describe('Week Calculation Utils', () => {
  describe('calculateWeeksBack', () => {
    it('should calculate correct number of weeks back', () => {
      const testDate = new Date('2025-01-02')
      const endWeek = [startOfWeek(testDate, { weekStartsOn: 1 }), endOfWeek(testDate, { weekStartsOn: 1 })]
      
      // Test 14 uger tilbage
      const result14 = calculateWeeksBack(endWeek, 14)
      expect(result14).toBeDefined()
      expect(result14.weeksBack).toBe(14)
      expect(result14.startDate).toBeDefined()
      expect(result14.endDate).toBeDefined()
      expect(result14.formatted).toBeDefined()
      
      // Test 15 uger tilbage
      const result15 = calculateWeeksBack(endWeek, 15)
      expect(result15).toBeDefined()
      expect(result15.weeksBack).toBe(15)
      
      // Test 10 uger tilbage
      const result10 = calculateWeeksBack(endWeek, 10)
      expect(result10).toBeDefined()
      expect(result10.weeksBack).toBe(10)
    })
    
    it('should handle invalid input', () => {
      expect(calculateWeeksBack(null)).toBeNull()
      expect(calculateWeeksBack(undefined)).toBeNull()
      expect(calculateWeeksBack([])).toBeNull()
      expect(calculateWeeksBack([new Date()])).toBeNull()
    })
    
    it('should handle different week numbers', () => {
      const testDate = new Date('2025-06-15')
      const endWeek = [startOfWeek(testDate, { weekStartsOn: 1 }), endOfWeek(testDate, { weekStartsOn: 1 })]
      
      // Test forskellige antal uger tilbage
      for (let weeks = 1; weeks <= 20; weeks++) {
        const result = calculateWeeksBack(endWeek, weeks)
        expect(result).toBeDefined()
        expect(result.weeksBack).toBe(weeks)
      }
    })
  })
  
  describe('calculate14WeeksBack', () => {
    it('should be equivalent to calculateWeeksBack with 14 weeks', () => {
      const testDate = new Date('2025-01-02')
      const endWeek = [startOfWeek(testDate, { weekStartsOn: 1 }), endOfWeek(testDate, { weekStartsOn: 1 })]
      
      const result14 = calculate14WeeksBack(endWeek)
      const resultGeneric = calculateWeeksBack(endWeek, 14)
      
      expect(result14).toEqual(resultGeneric)
    })
  })
  
  describe('calculate15WeeksBack', () => {
    it('should be equivalent to calculateWeeksBack with 15 weeks', () => {
      const testDate = new Date('2025-01-02')
      const endWeek = [startOfWeek(testDate, { weekStartsOn: 1 }), endOfWeek(testDate, { weekStartsOn: 1 })]
      
      const result15 = calculate15WeeksBack(endWeek)
      const resultGeneric = calculateWeeksBack(endWeek, 15)
      
      expect(result15).toEqual(resultGeneric)
    })
  })
  
  describe('calculateWeekRange', () => {
    it('should calculate correct week range', () => {
      const startDate = new Date('2025-01-01')
      const endDate = new Date('2025-01-15')
      
      const result = calculateWeekRange(startDate, endDate, 14)
      
      expect(result).toBeDefined()
      expect(result.startWeek).toBeDefined()
      expect(result.endWeek).toBeDefined()
      expect(result.weeksBack).toBe(14)
      expect(Array.isArray(result.startWeek)).toBe(true)
      expect(Array.isArray(result.endWeek)).toBe(true)
      expect(result.startWeek.length).toBe(2)
      expect(result.endWeek.length).toBe(2)
    })
    
    it('should handle same start and end date', () => {
      const testDate = new Date('2025-01-02')
      
      const result = calculateWeekRange(testDate, testDate, 14)
      
      expect(result).toBeDefined()
      expect(result.startWeek).toBeDefined()
      expect(result.endWeek).toBeDefined()
      
      // Verificer at startWeek er før endWeek
      expect(result.startWeek[0].getTime()).toBeLessThan(result.endWeek[1].getTime())
    })
    
    it('should handle invalid input', () => {
      expect(calculateWeekRange(null, null)).toBeNull()
      expect(calculateWeekRange(undefined, undefined)).toBeNull()
      expect(calculateWeekRange(new Date(), null)).toBeNull()
      expect(calculateWeekRange(null, new Date())).toBeNull()
    })
    
    it('should maintain correct week structure', () => {
      const testDate = new Date('2025-01-02')
      const result = calculateWeekRange(testDate, testDate, 14)
      
      // Verificer uge struktur
      expect(result.startWeek[0].getDay()).toBe(1) // Mandag
      expect(result.startWeek[1].getDay()).toBe(0) // Søndag
      expect(result.endWeek[0].getDay()).toBe(1)   // Mandag
      expect(result.endWeek[1].getDay()).toBe(0)   // Søndag
    })
  })
  
  describe('Edge cases', () => {
    it('should handle year boundaries', () => {
      const newYearDate = new Date('2025-01-01')
      const endWeek = [startOfWeek(newYearDate, { weekStartsOn: 1 }), endOfWeek(newYearDate, { weekStartsOn: 1 })]
      
      const result = calculateWeeksBack(endWeek, 14)
      expect(result).toBeDefined()
      expect(result.startDate).toBeDefined()
      expect(result.endDate).toBeDefined()
    })
    
    it('should handle leap years', () => {
      const leapYearDate = new Date('2024-02-29')
      const endWeek = [startOfWeek(leapYearDate, { weekStartsOn: 1 }), endOfWeek(leapYearDate, { weekStartsOn: 1 })]
      
      const result = calculateWeeksBack(endWeek, 14)
      expect(result).toBeDefined()
      expect(result.startDate).toBeDefined()
      expect(result.endDate).toBeDefined()
    })
    
    it('should handle very large week numbers', () => {
      const testDate = new Date('2025-01-02')
      const endWeek = [startOfWeek(testDate, { weekStartsOn: 1 }), endOfWeek(testDate, { weekStartsOn: 1 })]
      
      const result = calculateWeeksBack(endWeek, 52) // Et helt år tilbage
      expect(result).toBeDefined()
      expect(result.weeksBack).toBe(52)
    })
  })
})
