import { subWeeks, startOfWeek, endOfWeek, format } from 'date-fns'
import { da } from 'date-fns/locale'

/**
 * Beregner et bestemt antal uger tilbage fra en given uge (INKLUSIV - matcher timeanddate.com)
 * @param {Array} endWeek - Array med [startDate, endDate] for slutugen
 * @param {number} weeksBack - Antal inklusive uger tilbage at beregne (standard: 14)
 * @returns {Object|null} Objekt med startDate, endDate og formatted information
 */
export const calculateWeeksBack = (endWeek, weeksBack = 14) => {
  if (!endWeek || !Array.isArray(endWeek) || endWeek.length < 2) return null
  
  try {
    const endWeekDate = endWeek[1] // Søndag (ugeslut)
    
    // Valider at datoen er gyldig
    if (!endWeekDate || isNaN(endWeekDate.getTime())) {
      return null
    }
    
    // For inklusive uger: træk (weeksBack - 1) fra for at matche timeanddate.com
    // Eksempel: calculateWeeksBack(15) = 15 inklusive uger (som timeanddate.com)
    const weeksBackDate = subWeeks(endWeekDate, weeksBack - 1)
    
    // Valider at den beregnede dato er gyldig
    if (isNaN(weeksBackDate.getTime())) {
      return null
    }
    
    const startDate = startOfWeek(weeksBackDate, { weekStartsOn: 1 }) // Mandag
    const endDate = endOfWeek(weeksBackDate, { weekStartsOn: 1 }) // Søndag
    
    return {
      startDate: startDate,
      endDate: endDate,
      weeksBack: weeksBack,
      formatted: {
        start: format(startDate, 'dd/MM/yyyy', { locale: da }),
        end: format(endDate, 'dd/MM/yyyy', { locale: da }),
        weekNumber: format(weeksBackDate, 'w', { locale: da }),
        year: format(weeksBackDate, 'yyyy', { locale: da }),
        weekYear: format(weeksBackDate, 'w-yyyy', { locale: da })
      }
    }
  } catch (error) {
    console.error('Fejl i calculateWeeksBack:', error)
    return null
  }
}

/**
 * Beregner 14 uger tilbage fra endWeek (INKLUSIV - matcher timeanddate.com)
 * @param {Array} endWeek - Array med [startDate, endDate] for slutugen
 * @returns {Object|null} Objekt med startDate, endDate og formatted information
 */
export const calculate14WeeksBack = (endWeek) => {
  return calculateWeeksBack(endWeek, 14)
}

/**
 * Beregner 15 uger tilbage fra endWeek (INKLUSIV - matcher timeanddate.com)
 * @param {Array} endWeek - Array med [startDate, endDate] for slutugen
 * @returns {Object|null} Objekt med startDate, endDate og formatted information
 */
export const calculate15WeeksBack = (endWeek) => {
  return calculateWeeksBack(endWeek, 15)
}

/**
 * Beregner uger mellem to datoer (INKLUSIV - matcher timeanddate.com)
 * @param {Date} startDate - Startdato
 * @param {Date} endDate - Slutdato
 * @param {number} weeksBack - Antal inklusive uger tilbage at beregne
 * @returns {Object|null} Objekt med startWeek og endWeek arrays
 */
export const calculateWeekRange = (startDate, endDate, weeksBack = 14) => {
  if (!startDate || !endDate) return null
  
  try {
    // Find start og slut af ugen for slutdatoen (endWeek)
    const endWeekStart = startOfWeek(endDate, { weekStartsOn: 1 }) // Mandag
    const endWeekEnd = endOfWeek(endDate, { weekStartsOn: 1 }) // Søndag
    
    // Opdater endWeek med uge arrayet
    const endWeek = [endWeekStart, endWeekEnd]
    
    // For inklusive uger: træk (weeksBack - 1) fra for at matche timeanddate.com
    const weeksBackDate = subWeeks(endWeekStart, weeksBack - 1)
    const startWeekStart = startOfWeek(weeksBackDate, { weekStartsOn: 1 }) // Mandag
    const startWeekEnd = endOfWeek(weeksBackDate, { weekStartsOn: 1 }) // Søndag
    
    // Opdater startWeek med uger tilbage
    const startWeek = [startWeekStart, startWeekEnd]
    
    return { startWeek, endWeek, weeksBack }
  } catch (error) {
    console.error('Fejl i calculateWeekRange:', error)
    return null
  }
}
