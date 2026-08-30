import { Controller } from "@hotwired/stimulus"
import Litepicker from "litepicker"

export default class extends Controller {
  static targets = [ "collectionWrapper", "returnWrapper" ]

  connect() {
    const firstInput = document.getElementById('collection_date_input')
    const secondInput = document.getElementById('return_date_input')
    if (!firstInput || !secondInput) return

    const todayMidnight = new Date()
    const isMobile = window.innerWidth <= 768
    todayMidnight.setHours(0, 0, 0, 0)
    
    this.picker = new Litepicker({
      element: this.collectionWrapperTarget,
      elementEnd: this.returnWrapperTarget,
      singleMode: false,
      numberOfMonths: isMobile ? 1 : 2,
      numberOfColumns: isMobile ? 1 : 2,
      minDate: todayMidnight,
      tooltip: true,
      switchingMonths: true,
      selectForward: true,
      autoApply: true,
      setup: (picker) => {
        picker.on('selected', (date1, date2) => {
          firstInput.value = date1.format('YYYY-MM-DD')
          secondInput.value = date2.format('YYYY-MM-DD')
          firstInput.form.requestSubmit()
        })
      }
    })
  }

  openCalendar(event) {
    event.preventDefault()
    event.stopPropagation()
    this.picker.show()
  }
}
