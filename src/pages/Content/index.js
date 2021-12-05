import Popup from '../Popup/Popup';

console.log('Content script works!')
console.log('Must reload extension for modifications to take effect.')

const storage = chrome?.storage?.sync
let autoLootEnabled = false
let autoSlayerEnabled = false
let desiredMobs = ''
let autoFoodEnabled = false
let autoRaiderEnabled = false
let autoMinerEnabled = false
let desiredOres = ''

storage.get('autoloot', (result) => autoLootEnabled = result.autoloot)
storage.get('autoslayer', (result) => autoSlayerEnabled = result.autoslayer)
storage.get('desiredmobs', (result) => desiredMobs = result.desiredmobs)
storage.get('autofood', (result) => autoFoodEnabled = result.autofood)
storage.get('autominer', (result) => autoMinerEnabled = result.autominer)
storage.get('desiredores', (result) => desiredOres = result.desiredores)
storage.get('golbinraider', (result) => autoRaiderEnabled = result.golbinraider)

setInterval(() => {
  try {
    autoLooter()
    autoFood()
  } catch (error) {
    console.log("Something went wrong with autoLooter or autoFood", error)
  }
}, 60000)

setInterval(() => {
  try {
    autoSlayer()
    autoMiner()
  } catch (error) {
    console.log("Something went wrong with autoSlayer or autoMiner", error)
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

const autoMiner = () => {
  storage.get('autominer', (result) => autoMinerEnabled = result.autominer)
  if (!autoMinerEnabled) return

  const miningContainer = document.getElementById('mining-ores-container')
  if (!miningContainer) return

  storage.get('desiredores', (result) => desiredOres = result.desiredores)

  // Index of rocks: 0 = Rune Essence, 10 = Dragonite Ore
  let allRocks = document.querySelectorAll('mining-rock:not(.d-none)')
  let mineRocks = []
  if (desiredOres) {
    const desiredOresList = desiredOres.split(',')
    desiredOresList.forEach((ore, index) => {
      mineRocks[index] = allRocks[ore]
    })
  } else {
    allRocks.forEach(rock => {
      mineRocks.push(rock)
    })
    mineRocks = mineRocks.reverse()
  }

  // Finds the first prioritized rock with HP
  let theRock = mineRocks.find(rock => 
    Number(rock.querySelector('.progress-bar.bg-danger').style.width.replace('%', '')) > 0
  )

  // Click it if it's not active
  let rockActive = theRock.querySelector('.block-content small').innerText === "Mining"
  if (!rockActive) {
    theRock.firstElementChild.click()
  }
}

const autoRaider = () => {
  storage.get('golbinraider', (result) => autoRaiderEnabled = result.golbinraider)
  if (!autoRaiderEnabled) return

  let gearContainer = document.querySelector('#combat-menu-0')
  if (!gearContainer) return

  let pickerContainer = document.querySelector('.swal2-modal')
  if (pickerContainer) {
    let buttons = document.querySelectorAll('.swal2-modal button.m-2')
    let weapon = document.querySelector('#combat-menu-0 #combat-equipment-slot-4-0')
    let weaponText = weapon.src.match(/(?<=bank\/).*?(?=.png)/g)[0]

    if (weaponText === 'weapon_sword' || weaponText === 'weapon_scimitar_bronze') {
      buttons[0].click()
      let pickButtons = document.querySelectorAll('.swal2-modal button.btn-outline-success')
      pickButtons.forEach(button => {
        let pickWeaponText = button.innerText.match(/(?<=x ).*?(?=\\n)/g)[0]
      })
    }
  }
}