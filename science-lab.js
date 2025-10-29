/* Task 1: Compile Participant Details with Shorthand Property Names */
// ok so I’m using shorthand variables here
const name = "Ali Graf"
const age = 30
const studyField = "Biotechnology"

// shorthand object
const participant = { name, age, studyField }

console.log("Task 1:", participant)



/* Task 2: Arrow Function displayInfo (should show undefined) */
// copying the object and adding a shorthand arrow fn
// note: arrow functions dont have their own this
const participantWithArrow = {
  ...participant,
  displayInfo: () => {
    console.log(`Arrow displayInfo => ${this.name}, ${this.age}, ${this.studyField}`)
  }
}

console.log("\nTask 2 output (expect undefined stuff):")
participantWithArrow.displayInfo()



/* Task 3: Regular method displayInfo (should work fine) */
// same idea but using normal shorthand fn syntax
const participantWithMethod = {
  ...participant,
  displayInfo() {
    console.log(`Regular displayInfo => ${this.name}, ${this.age}, ${this.studyField}`)
  }
}

console.log("\nTask 3 output (should print values correctly):")
participantWithMethod.displayInfo()

/*
  Observations:
  arrow fn gives undefined because it doesnt have its own "this"
  normal method works because "this" = the object
*/



/* Task 4: Using Computed Property Names */
// I’m calling this before declaring it, but it still works cause of hoisting
const updated = updateParticipantInfo(participant, "studyField", "Astrophysics")

console.log("\nTask 4 output (updated field):")
console.log(updated)

// function to update property dynamically
function updateParticipantInfo(object, propertyName, value) {
  return { ...object, [propertyName]: value }
}