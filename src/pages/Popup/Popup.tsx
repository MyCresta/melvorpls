import React, { useState } from 'react'
import './Popup.scss'

const storage = chrome.storage.sync

const Popup: React.FC = () => {
  const [isAutoLoot, setAutoLoot] = useState(false)
  const [isAutoSlayer, setAutoSlayer] = useState(false)
  const [desiredMobs, setDesiredMobs] = useState('')
  const [isAutoFood, setAutoFood] = useState(false)
  const [isAutoMiner, setAutoMiner] = useState(false)
  const [desiredOres, setDesiredOres] = useState('')
  const [isGolbinRaider, setGolbinRaider] = useState(false)
  const [loaded, setLoaded] = useState(false)

  if (!loaded) {
    setLoaded(true)
    storage.get('autoloot', (result) => setAutoLoot(result.autoloot))
    storage.get('autoslayer', (result) => setAutoSlayer(result.autoslayer))
    storage.get('desiredmobs', (result) => setDesiredMobs(result.desiredmobs))
    storage.get('autofood', (result) => setAutoFood(result.autofood))
    storage.get('autominer', (result) => setAutoMiner(result.autominer))
    storage.get('desiredores', (result) => setDesiredOres(result.desiredores))
    storage.get('golbinraider', (result) => setGolbinRaider(result.golbinraider))
  }

  const handleLootChange = (e: any) => {
    const eventChecked = e.target.checked
    setAutoLoot(eventChecked)
    storage.set({ 'autoloot': eventChecked })
  }

  const handleSlayerChange = (e: any) => {
    const eventChecked = e.target.checked
    setAutoSlayer(eventChecked)
    storage.set({ 'autoslayer': eventChecked })
  }

  const handleMobChange = (e: any) => {
    const eventValue = e.target.value
    setDesiredMobs(eventValue)
    storage.set({ 'desiredmobs': eventValue })
  }

  const handleFoodChange = (e: any) => {
    const eventChecked = e.target.checked
    setAutoFood(eventChecked)
    storage.set({ 'autofood': eventChecked })
  }

  const handleMinerChange = (e: any) => {
    const eventChecked = e.target.checked
    setAutoMiner(eventChecked)
    storage.set({ 'autominer': eventChecked })
  }

  const handleOreChange = (e: any) => {
    const eventValue = e.target.value
    setDesiredOres(eventValue)
    storage.set({ 'desiredores': eventValue })
  }

  const handleGolbinChange = (e: any) => {
    const eventChecked = e.target.checked
    setGolbinRaider(eventChecked)
    storage.set({ 'golbinraider': eventChecked })
  }

  return (
    <div className="App">
      <div className="baap">
        <span className="name">Melvor yes</span>

        <label className="autoloot">
          <span className="title">Autoloot</span>
          <input type="checkbox"
            checked={isAutoLoot}
            onChange={(e) => handleLootChange(e)}
          />
        </label>

        <label className="autofood">
          <span className="title">Swap food?</span>
          <input type="checkbox"
            checked={isAutoFood}
            onChange={(e) => handleFoodChange(e)}
          />
        </label>

        <label className="golbinraider">
          <span className="title">Golbin Raider</span>
          <input type="checkbox"
            checked={isGolbinRaider}
            onChange={(e) => handleGolbinChange(e)}
          />
        </label>

        <label className="autominer">
          <span className="title">Autominer</span>
          <input type="checkbox"
            checked={isAutoMiner}
            onChange={(e) => handleMinerChange(e)}
          />
        </label>

        <label className="autominerore">
          <span className="title">Ore</span>
          <input type="text"
            value={desiredOres}
            onChange={(e) => setDesiredOres(e.target.value)}
            onBlur={(e) => handleOreChange(e)}
          />
        </label>

        <label className="autoslayer">
          <span className="title">Autoslayer</span>
          <input type="checkbox"
            checked={isAutoSlayer}
            onChange={(e) => handleSlayerChange(e)}
          />
        </label>

        <label className="autoslayermobs">
          <span className="title">Mobs</span>
          <input type="text"
            value={desiredMobs}
            onChange={(e) => setDesiredMobs(e.target.value)}
            onBlur={(e) => handleMobChange(e)}
          />
        </label>
      </div>
    </div>
  )
}

export default Popup