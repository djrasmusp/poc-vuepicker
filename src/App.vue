<template>
  <div id="app">
    <div class="container">
      <h1>Formular med Date og Week Pickers</h1>
      
      <form @submit.prevent="submitForm" class="form">
        <div class="form-group">
          <label for="selectedDate">Valgt dato:</label>
          <VueDatePicker
            id="selectedDate"
            v-model="formData.selectedDate"
            :enable-time-picker="false"
            :format="'dd/MM/yyyy'"
            :locale="'da'"
            :max-date="new Date()"
            placeholder="Vælg en dato (i dag eller tidligere)"
            :clearable="true"
          />
          <div v-if="formData.selectedDate" class="date-format-info">
            <strong>Valgt dato:</strong> {{ format(formData.selectedDate, 'dd/MM/yyyy', { locale: da }) }}
          </div>
        </div>

        <div class="form-group">
          <label for="startWeek">Startuge:</label>
          <VueDatePicker
            id="startWeek"
            v-model="formData.startWeek"
            week-picker
            :week-starts-on="1"
            :clearable="true"
          />
          <div v-if="startWeekInfo" class="week-format-info">
            <strong>Ugenummer-år:</strong> {{ startWeekInfo.weekYear }}<br>
            <strong>Mandag:</strong> {{ startWeekInfo.monday }}<br>
            <strong>Søndag:</strong> {{ startWeekInfo.sunday }}
          </div>
        </div>

        <div class="form-group">
          <label for="endWeek">Slutuge:</label>
          <VueDatePicker
            id="endWeek"
            v-model="formData.endWeek"
            week-picker
            :week-starts-on="1"
            :min-date="formData.startWeek ? formData.startWeek[0] : null"
          />
          <div v-if="endWeekInfo" class="week-format-info">
            <strong>Ugenummer-år:</strong> {{ endWeekInfo.weekYear }}<br>
            <strong>Mandag:</strong> {{ endWeekInfo.monday }}<br>
            <strong>Søndag:</strong> {{ endWeekInfo.sunday }}
          </div>
        </div>

        <button type="submit" class="submit-btn">Send formular</button>
      </form>

      <!-- Vis 15 uger tilbage beregning (INKLUSIV) -->
      <div v-if="formData.endWeek" class="calculation-result">
        <h3>15 uger tilbage fra slutuge (INKLUSIV):</h3>
        <div v-if="fifteenWeeksBack" class="week-info">
          <p><strong>Uge periode:</strong> {{ fifteenWeeksBack.formatted.start }} - {{ fifteenWeeksBack.formatted.end }}</p>
          <p><strong>Ugenummer-år:</strong> {{ fifteenWeeksBack.formatted.weekYear }}</p>
          <p><strong>Ugenummer:</strong> {{ fifteenWeeksBack.formatted.weekNumber }}</p>
          <p><strong>År:</strong> {{ fifteenWeeksBack.formatted.year }}</p>
          <p><strong>Startdato:</strong> {{ fifteenWeeksBack.formatted.start }}</p>
          <p><strong>Slutdato:</strong> {{ fifteenWeeksBack.formatted.end }}</p>
        </div>
        <div v-else class="error-info">
          <p>⚠️ Kunne ikke beregne 15 uger tilbage. Tjek konsollen for fejldetaljer.</p>
          <p><strong>Debug info:</strong></p>
          <pre>{{ JSON.stringify(formData.endWeek, null, 2) }}</pre>
        </div>
      </div>

      <!-- Vis korrekt antal uger mellem startWeek og endWeek -->
      <div v-if="formData.startWeek && formData.endWeek" class="weeks-difference">
        <h3>Uge forskel mellem start og slut:</h3>
        <div v-if="weeksDifference !== null" class="difference-info">
          <p><strong>Komplette uger (date-fns):</strong> {{ weeksDifference.completeWeeks }} uger</p>
          <p><strong>Inklusiv uger (timeanddate.com):</strong> {{ weeksDifference.inclusiveWeeks }} uger</p>
          <p><strong>Forklaring:</strong> {{ weeksDifference.explanation }}</p>
          <hr style="margin: 10px 0; border: 1px solid #ddd;">
          <p><strong>Fra:</strong> {{ getWeekInfo(formData.startWeek)?.monday }} ({{ getWeekInfo(formData.startWeek)?.weekYear }})</p>
          <p><strong>Til:</strong> {{ getWeekInfo(formData.endWeek)?.sunday }} ({{ getWeekInfo(formData.endWeek)?.weekYear }})</p>
        </div>
        <div v-else class="error-info">
          <p>⚠️ Kunne ikke beregne uge forskel. Tjek konsollen for fejldetaljer.</p>
        </div>
      </div>

      <div v-if="submitted" class="result">
        <h3>Formulardata:</h3>
        <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
        <div v-if="fifteenWeeksBack" class="calculation-data">
          <h4>15 uger tilbage beregning:</h4>
          <pre>{{ JSON.stringify(fifteenWeeksBack, null, 2) }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, ref, computed, watch } from 'vue'
import { format, startOfWeek, endOfWeek, differenceInWeeks } from 'date-fns'
import { da } from 'date-fns/locale'
import { calculateWeeksBack, calculateWeekRange } from './utils/weekCalculation.js'

export default {
  name: 'App',
  setup() {
    const submitted = ref(false)
    
    const formData = reactive({
      selectedDate: null,
      startWeek: null,
      endWeek: null
    })

    // Funktion der beregner 15 uger tilbage fra endWeek (INKLUSIV - 15 uger totalt)
    const calculate15WeeksBack = (endWeek) => {
      return calculateWeeksBack(endWeek, 15)
    }

    // Computed property der automatisk beregner 15 uger tilbage når endWeek ændres
    const fifteenWeeksBack = computed(() => {
      return calculate15WeeksBack(formData.endWeek)
    })

    // Computed property der beregner det korrekte antal uger mellem startWeek og endWeek
    const weeksDifference = computed(() => {
      if (!formData.startWeek || !formData.endWeek || 
          !Array.isArray(formData.startWeek) || !Array.isArray(formData.endWeek) ||
          formData.startWeek.length < 2 || formData.endWeek.length < 2) {
        return null
      }
      
      try {
        const startDate = formData.startWeek[0] // Mandag i startWeek
        const endDate = formData.endWeek[1]     // Søndag i endWeek
        
        if (!startDate || !endDate || isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
          return null
        }
        
        // differenceInWeeks beregner kun komplette uger mellem datoerne
        const completeWeeks = differenceInWeeks(endDate, startDate)
        
        // For at matche timeanddate.com skal vi tælle alle uger der rører perioden
        // Dette inkluderer både start- og slutuge
        const inclusiveWeeks = completeWeeks + 1
        
        return {
          completeWeeks: completeWeeks,
          inclusiveWeeks: inclusiveWeeks,
          explanation: completeWeeks === 14 ? 
            `${completeWeeks} komplette uger (date-fns) = ${inclusiveWeeks} uger inklusiv (timeanddate.com)` :
            completeWeeks === 15 ?
            `${completeWeeks} komplette uger (date-fns) = ${inclusiveWeeks} uger inklusiv (timeanddate.com)` :
            `${completeWeeks} komplette uger`
        }
      } catch (error) {
        console.error('Fejl i weeksDifference beregning:', error)
        return null
      }
    })

    // Funktion der viser uge information med mandag-søndag
    const getWeekInfo = (weekData) => {
      if (!weekData || !Array.isArray(weekData) || weekData.length < 2) return null
      
      try {
        const weekStart = weekData[0] // Mandag
        const weekEnd = weekData[1]   // Søndag
        
        return {
          monday: format(weekStart, 'dd/MM/yyyy', { locale: da }),
          sunday: format(weekEnd, 'dd/MM/yyyy', { locale: da }),
          weekNumber: format(weekStart, 'w', { locale: da }),
          year: format(weekStart, 'yyyy', { locale: da }),
          weekYear: format(weekStart, 'w-yyyy', { locale: da })
        }
      } catch (error) {
        console.error('Fejl i getWeekInfo:', error)
        return null
      }
    }

    // Computed properties for uge information
    const startWeekInfo = computed(() => {
      return getWeekInfo(formData.startWeek)
    })

    const endWeekInfo = computed(() => {
      return getWeekInfo(formData.endWeek)
    })

    // Funktion der opdaterer startWeek og endWeek når selectedDate ændres
    const updateWeeksFromSelectedDate = (selectedDate) => {
      if (!selectedDate) {
        formData.startWeek = null
        formData.endWeek = null
        return
      }
      
      try {
        // Brug utility funktionen til at beregne uge rækkevidde (15 uger inklusiv)
        const result = calculateWeekRange(selectedDate, selectedDate, 15)
        
        if (result) {
          formData.startWeek = result.startWeek
          formData.endWeek = result.endWeek
        }
      } catch (error) {
        console.error('Fejl i updateWeeksFromSelectedDate:', error)
      }
    }

    // Watcher der overvåger selectedDate ændringer
    watch(() => formData.selectedDate, (newDate) => {
      updateWeeksFromSelectedDate(newDate)
    })

    const submitForm = () => {
      submitted.value = true
      console.log('Formular indsendt:', formData)
      console.log('15 uger tilbage fra slutuge:', fifteenWeeksBack.value)
    }

    return {
      formData,
      submitted,
      submitForm,
      fifteenWeeksBack,
      weeksDifference,
      startWeekInfo,
      endWeekInfo,
      getWeekInfo,
      format,
      da
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  padding: 40px;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 2.2rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  font-weight: 600;
  color: #555;
  font-size: 1.1rem;
}

input[type="text"],
input[type="email"] {
  padding: 12px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

input[type="text"]:focus,
input[type="email"]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  margin-top: 10px;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.submit-btn:active {
  transform: translateY(0);
}

.result {
  margin-top: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.result h3 {
  color: #333;
  margin-bottom: 15px;
}

.result pre {
  background: white;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.9rem;
  color: #555;
}

.calculation-result {
  margin-top: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%);
  border-radius: 8px;
  border-left: 4px solid #2196f3;
}

.calculation-result h3 {
  color: #1976d2;
  margin-bottom: 15px;
  font-size: 1.3rem;
}

.week-info {
  background: white;
  padding: 15px;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.week-info p {
  margin: 8px 0;
  color: #333;
  font-size: 1rem;
}

.error-info {
  background: #ffebee;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #f44336;
}

.error-info p {
  margin: 8px 0;
  color: #c62828;
  font-size: 1rem;
}

.error-info pre {
  background: white;
  padding: 10px;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #666;
  margin-top: 10px;
}

.week-format-info {
  margin-top: 8px;
  padding: 8px 12px;
  background: #e8f5e8;
  border-radius: 4px;
  border-left: 3px solid #4caf50;
  font-size: 0.9rem;
  color: #2e7d32;
}

.date-format-info {
  margin-top: 8px;
  padding: 8px 12px;
  background: #e3f2fd;
  border-radius: 4px;
  border-left: 3px solid #2196f3;
  font-size: 0.9rem;
  color: #1976d2;
}

.weeks-difference {
  margin: 20px 0;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.weeks-difference h3 {
  margin: 0 0 15px 0;
  color: #495057;
  font-size: 1.2rem;
}

.difference-info {
  background: white;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #28a745;
}

.difference-info p {
  margin: 8px 0;
  color: #155724;
  font-size: 1rem;
}

.calculation-data {
  margin-top: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 3px solid #2196f3;
}

.calculation-data h4 {
  color: #1976d2;
  margin-bottom: 10px;
}

/* VueDatePicker styling */
.dp__input {
  padding: 12px 16px !important;
  border: 2px solid #e1e5e9 !important;
  border-radius: 8px !important;
  font-size: 1rem !important;
  transition: border-color 0.3s ease !important;
}

.dp__input:focus {
  outline: none !important;
  border-color: #667eea !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
}

.dp__clear_icon {
  color: #999 !important;
}

.dp__clear_icon:hover {
  color: #667eea !important;
}
</style>
