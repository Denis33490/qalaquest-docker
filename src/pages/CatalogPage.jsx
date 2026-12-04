import { useState } from 'react'
import { cities } from '../data/cities.js'
import Hero from '../components/Hero.jsx'
import QuestCard from '../components/QuestCard.jsx'
import { quests } from '../data/quests.js'

export default function CatalogPage({ favoriteIds, onToggle }) {
  const [cityFilter, setCityFilter] = useState('all')
  const visibleQuests = quests.filter((quest) =>
    cityFilter === 'all' || quest.city === cityFilter,
  )

  return (
    <>
      <Hero />
      <section aria-labelledby="quests-heading">
        <div className="section-heading">
          <h2 id="quests-heading">Каталог квестов</h2>
          <p className="count" aria-live="polite">Избранное · {favoriteIds.length}</p>
        </div>
        <div className="catalog-filter">
          <label className="field">
            Фильтр по городу
            <select value={cityFilter} onChange={(event) => setCityFilter(event.target.value)}>
              <option value="all">Все города</option>
              {cities.map((city) => <option key={city.id} value={city.name}>{city.name}</option>)}
            </select>
          </label>
          <p className="muted" aria-live="polite">Найдено квестов: {visibleQuests.length}</p>
        </div>
        <div className="quest-grid">
          {visibleQuests.map((quest) => (
            <QuestCard
              key={quest.id}
              quest={quest}
              isFavorite={favoriteIds.includes(quest.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      </section>
    </>
  )
}
