export default function QuestCard({ quest, isFavorite, onToggle }) {
  return (
    <article className={`quest-card quest-card--${quest.tone}`}>
      <p className="card-meta">{quest.city} <span aria-hidden="true">·</span> {quest.minutes} мин</p>
      <h3>{quest.title}</h3>
      <p>{quest.description}</p>
      <button
        type="button"
        className="button button--outline"
        aria-label={`В избранное: ${quest.title}`}
        aria-pressed={isFavorite}
        onClick={() => onToggle(quest.id)}
      >
        В избранное
      </button>
    </article>
  )
}
