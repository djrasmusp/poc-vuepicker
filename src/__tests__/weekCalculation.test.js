import { describe, it, expect } from 'vitest'
import { startOfWeek, endOfWeek, differenceInWeeks, eachWeekOfInterval, startOfYear, endOfYear } from 'date-fns'
import { calculateWeeksBack, calculateWeekRange } from '../utils/weekCalculation.js'

// Funktion der opdaterer startWeek og endWeek når selectedDate ændres
const updateWeeksFromSelectedDate = (selectedDate) => {
  if (!selectedDate) {
    return { startWeek: null, endWeek: null }
  }
  
  try {
    // Brug utility funktionen til at beregne uge rækkevidde
    const result = calculateWeekRange(selectedDate, selectedDate, 14)
    
    if (result) {
      return { startWeek: result.startWeek, endWeek: result.endWeek }
    }
    
    return { startWeek: null, endWeek: null }
  } catch (error) {
    console.error('Fejl i updateWeeksFromSelectedDate:', error)
    return { startWeek: null, endWeek: null }
  }
}

// Funktion der beregner antal uger mellem to uger
const calculateWeeksBetween = (startWeek, endWeek) => {
  if (!startWeek || !endWeek || !Array.isArray(startWeek) || !Array.isArray(endWeek)) {
    return null
  }
  
  const startMonday = startWeek[0] // Mandag i startWeek
  const endSunday = endWeek[1]     // Søndag i endWeek
  
  return differenceInWeeks(endSunday, startMonday) + 1 // +1 for at inkludere begge uger
}

// Funktion der beregner antal uger mellem to uger ved at tælle ugerne
const countWeeksBetween = (startWeek, endWeek) => {
  if (!startWeek || !endWeek || !Array.isArray(startWeek) || !Array.isArray(endWeek) || startWeek.length < 2 || endWeek.length < 2) {
    return null
  }
  
  const startMonday = startWeek[0] // Mandag i startWeek
  const endSunday = endWeek[1]     // Søndag i endWeek
  
  // Valider at datoerne er gyldige
  if (!startMonday || !endSunday || isNaN(startMonday.getTime()) || isNaN(endSunday.getTime())) {
    return null
  }
  
  // Brug eachWeekOfInterval for at tælle ugerne præcist
  const weeks = eachWeekOfInterval(
    { start: startMonday, end: endSunday },
    { weekStartsOn: 1 }
  )
  
  return weeks.length
}

describe('Week Calculation Tests', () => {
  it('should always return exactly 14 complete weeks between startWeek Monday and endWeek Sunday (15 inclusive)', () => {
    // Test forskellige datoer gennem året
    const testDates = [
      new Date('2025-01-02'), // Uge 1, 2025
      new Date('2025-06-15'), // Midt på året
      new Date('2025-12-25'), // Jul
      new Date('2025-01-02'), // Nytårsaften
      new Date('2024-02-14'), // Valentinsdag
      new Date('2024-07-04'), // 4. juli
      new Date('2024-12-31'), // Nytårsaften
    ]
    
    testDates.forEach((testDate) => {
      const { startWeek, endWeek } = updateWeeksFromSelectedDate(testDate)
      
      // Verificer at både startWeek og endWeek er defineret
      expect(startWeek).toBeDefined()
      expect(endWeek).toBeDefined()
      expect(Array.isArray(startWeek)).toBe(true)
      expect(Array.isArray(endWeek)).toBe(true)
      
      // Beregn antal uger mellem startWeek og endWeek
      const weeksBetween = calculateWeeksBetween(startWeek, endWeek)
      
      // Verificer at der er præcis 14 komplette uger (15 inklusiv)
      expect(weeksBetween).toBe(14)
      
      // Verificer at startWeek er før endWeek
      expect(startWeek[0].getTime()).toBeLessThan(endWeek[1].getTime())
      
      // Verificer at startWeek starter på mandag
      const startWeekDay = startWeek[0].getDay()
      expect(startWeekDay).toBe(1) // 1 = mandag
      
      // Verificer at endWeek slutter på søndag
      const endWeekDay = endWeek[1].getDay()
      expect(endWeekDay).toBe(0) // 0 = søndag
    })
  })
  
  it('should handle edge cases correctly', () => {
    // Test med null/undefined input
    expect(updateWeeksFromSelectedDate(null)).toEqual({ startWeek: null, endWeek: null })
    expect(updateWeeksFromSelectedDate(undefined)).toEqual({ startWeek: null, endWeek: null })
    
    // Test med ugyldig dato
    const invalidDate = new Date('invalid')
    const result = updateWeeksFromSelectedDate(invalidDate)
    expect(result.startWeek).toBeDefined()
    expect(result.endWeek).toBeDefined()
  })
  
  it('should verify week boundaries are correct', () => {
    const testDate = new Date('2025-01-02')
    const { startWeek, endWeek } = updateWeeksFromSelectedDate(testDate)
    
    // Verificer at startWeek mandag er korrekt
    const startMonday = startWeek[0]
    const startSunday = startWeek[1]
    expect(startMonday.getDay()).toBe(1) // Mandag
    expect(startSunday.getDay()).toBe(0) // Søndag
    
    // Verificer at endWeek søndag er korrekt
    const endMonday = endWeek[0]
    const endSunday = endWeek[1]
    expect(endMonday.getDay()).toBe(1) // Mandag
    expect(endSunday.getDay()).toBe(0) // Søndag
    
    // Verificer at ugen er komplet (mandag til søndag)
    const startWeekDays = Math.floor((startSunday.getTime() - startMonday.getTime()) / (1000 * 60 * 60 * 24))
    expect(startWeekDays).toBe(6) // 6 dage mellem mandag og søndag
    
    const endWeekDays = Math.floor((endSunday.getTime() - endMonday.getTime()) / (1000 * 60 * 60 * 24))
    expect(endWeekDays).toBe(6) // 6 dage mellem mandag og søndag
  })
  
  it('should maintain consistent 14-week span across different dates (15 inclusive)', () => {
    const testDates = [
      new Date('2025-01-01'),
      new Date('2025-01-02'),
      new Date('2025-01-03'),
      new Date('2025-01-04'),
      new Date('2025-01-05'),
    ]
    
    const weeksBetween = testDates.map(date => {
      const { startWeek, endWeek } = updateWeeksFromSelectedDate(date)
      return calculateWeeksBetween(startWeek, endWeek)
    })
    
    // Alle beregninger skal give 14 komplette uger (15 inklusiv)
    weeksBetween.forEach(weeks => {
      expect(weeks).toBe(14)
    })
  })
  
  it('should always return exactly 14 complete weeks between startWeek Monday and endWeek Sunday (comprehensive, 15 inclusive)', () => {
    // Test med forskellige datoer gennem hele året 2025
    const year = 2025
    const startOfYearDate = startOfYear(new Date(year, 0, 1))
    const endOfYearDate = endOfYear(new Date(year, 11, 31))
    
    // Test hver uge i året
    const weeksInYear = eachWeekOfInterval(
      { start: startOfYearDate, end: endOfYearDate },
      { weekStartsOn: 1 }
    )
    
    weeksInYear.forEach((weekStart, index) => {
      // Test forskellige dage i ugen
      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const testDate = new Date(weekStart)
        testDate.setDate(testDate.getDate() + dayOffset)
        
        const { startWeek, endWeek } = updateWeeksFromSelectedDate(testDate)
        
        // Verificer at både startWeek og endWeek er defineret
        expect(startWeek).toBeDefined()
        expect(endWeek).toBeDefined()
        expect(Array.isArray(startWeek)).toBe(true)
        expect(Array.isArray(endWeek)).toBe(true)
        
        // Tæl ugerne mellem startWeek og endWeek
        const weeksBetween = countWeeksBetween(startWeek, endWeek)
        
        // Verificer at der er præcis 14 komplette uger (15 inklusiv)
        expect(weeksBetween).toBe(14)
        
        // Verificer at startWeek er før endWeek
        expect(startWeek[0].getTime()).toBeLessThan(endWeek[1].getTime())
        
        // Verificer uge struktur
        expect(startWeek[0].getDay()).toBe(1) // Mandag
        expect(startWeek[1].getDay()).toBe(0) // Søndag
        expect(endWeek[0].getDay()).toBe(1)   // Mandag
        expect(endWeek[1].getDay()).toBe(0)   // Søndag
      }
    })
  })
  
  it('should maintain 14-week span across year boundaries (15 inclusive)', () => {
    // Test datoer der spænder over årsskifte
    const yearBoundaryDates = [
      new Date('2024-12-30'), // Sidste uge i 2024
      new Date('2024-12-31'), // Nytårsaften
      new Date('2025-01-01'), // Nytår
      new Date('2025-01-02'), // 2. januar
      new Date('2025-01-05'), // Første søndag i 2025
    ]
    
    yearBoundaryDates.forEach((testDate) => {
      const { startWeek, endWeek } = updateWeeksFromSelectedDate(testDate)
      
      const weeksBetween = countWeeksBetween(startWeek, endWeek)
      expect(weeksBetween).toBe(14)
      
      // Verificer at ugerne er i korrekt rækkefølge
      expect(startWeek[0].getTime()).toBeLessThan(endWeek[0].getTime())
      expect(startWeek[1].getTime()).toBeLessThan(endWeek[1].getTime())
    })
  })
  
  it('should handle leap years correctly (14 complete weeks, 15 inclusive)', () => {
    // Test med skudår
    const leapYearDates = [
      new Date('2024-02-28'), // Skudår
      new Date('2024-02-29'), // Skuddag
      new Date('2024-03-01'), // Efter skuddag
    ]
    
    leapYearDates.forEach((testDate) => {
      const { startWeek, endWeek } = updateWeeksFromSelectedDate(testDate)
      
      const weeksBetween = countWeeksBetween(startWeek, endWeek)
      expect(weeksBetween).toBe(14)
    })
  })
})