import Popup from '../Popup/Popup';

console.log('Content script works!')
console.log('Must reload extension for modifications to take effect.')

const storage = chrome?.storage?.sync
let autoLootEnabled = false
let autoSlayerEnabled = false
let desiredMobs = ''
let autoFoodEnabled = false

storage.get('autoloot', (result) => autoLootEnabled = result.autoloot)
storage.get('autoslayer', (result) => autoSlayerEnabled = result.autoslayer)
storage.get('desiredmobs', (result) => desiredMobs = result.desiredmobs)
storage.get('autofood', (result) => autoFoodEnabled = result.autofood)

setInterval(() => {
  try {
    autoLooter()
  } catch (error) {
    console.log("Something went wrong with autoLooter", error)
  }
}, 60000)

setInterval(() => {
  try {
    autoFood()
  } catch (error) {
    console.log("Something went wrong with the foodSwapper", error)
  }
}, 120000)

setInterval(() => {
  try {
    autoSlayer()
  } catch (error) {
    console.log("Something went wrong with autoSlayer", error)
  }
}, 3000)

const autoLooter = () => {
  storage.get('autoloot', (result) => autoLootEnabled = result.autoloot)
  if (!autoLootEnabled) return

  let lootContainer = document.getElementById('combat-loot-text').innerText
  if (!lootContainer) return

  let lootNumber = lootContainer.match(/^\d+|\d+\b|\d+(?=\w)/g)
  if (lootNumber[0] > 1) {
    let lootAll = document.getElementById('combat-btn-loot-all')
    lootAll.click()
    console.log('autolooted')
  }
}

const autoFood = () => {
  storage.get('autofood', (result) => autoFoodEnabled = result.autofood)
  if (!autoFoodEnabled) return
  let currentFoodCount = document.querySelector('#combat-food-container span').innerText.replace(/[(,) ]/g, '')
  
  // Replaces current food if below 50 of them to the next one that is higher
  if (currentFoodCount < 50) {
    let foods = document.querySelectorAll('#combat-food-container .dropdown-item')
    let previousValue = 0
    foods.forEach(food => {
      let foodCount = Number(food.firstElementChild.innerText.replace(/[(,) ]/g, ''))
      if (foodCount > currentFoodCount && foodCount > previousValue) {
        food.click()
      }
      previousValue = foodCount
    })
  }
}

const autoSlayer = () => {
  storage.get('autoslayer', (result) => autoSlayerEnabled = result.autoslayer)
  if (!autoSlayerEnabled) return

  storage.get('desiredmobs', (result) => desiredMobs = result.desiredmobs)
  
  let currentMonster = document.getElementById('combat-enemy-name').innerText
  let currentSlayerTask = document.getElementById('combat-slayer-task-name').innerText.split('x ')[1]
  let moveToMonster = document.getElementById('combat-slayer-task-jump')
  let newTaskButton = document.getElementById('slayer-task-new-btn-text')

  if (desiredMobs === undefined || desiredMobs === '') {
    // auto questing without specific monster
    if (currentMonster !== currentSlayerTask) {
      moveToMonster.click()
      if (newTaskButton.innerText === 'Cancel') newTaskButton.click()
    }
  } else {
    // specified slayer task list
    const desiredMonsterList = desiredMobs.split(',')
  
    let isDesiredMonster = desiredMonsterList.some(monster => {
      return monster === currentSlayerTask
    })
  
    if (!isDesiredMonster) {
      let reroll = document.querySelector('div#combat-slayer-task-selection button')
      reroll.click()
    }
  
    if (isDesiredMonster && currentMonster !== '-' && currentMonster !== currentSlayerTask) {
      moveToMonster.click()
      if (newTaskButton.innerText === 'Cancel') newTaskButton.click()
    }
  }
}
