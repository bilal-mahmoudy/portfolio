<template>
  <section id="formation" class="formation-section" aria-labelledby="formation-title">
    <div class="formation-heading">
      <p class="eyebrow">EDUCATION</p>
      <h2 id="formation-title">Education<span>.</span></h2>
    </div>

    <ol class="formation-list">
      <li>
        <span class="formation-number">01</span>
        <div>
          <p class="formation-school">ISTA</p>
          <h3>Full-Stack Web Development</h3>
        </div>
        <span class="formation-status">First program</span>
      </li>
      <li>
        <span class="formation-number">02</span>
        <div>
          <p class="formation-school">Suptech </p>
          <h3>Digital Engineering and AI</h3>
        </div>
        <span class="formation-status">Currently studying</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.formation-section {
  padding: clamp(80px, 10vw, 150px) var(--page-gutter);
  color: var(--foreground);
  background: radial-gradient(ellipse at top right, #400909, transparent 55%), var(--background);
}

.formation-heading h2 {
  margin: 12px 0 clamp(36px, 5vw, 72px);
  font-family: var(--font-display);
  font-size: clamp(54px, 9vw, 124px);
  font-weight: 650;
  letter-spacing: -0.08em;
  line-height: 1;
}

.formation-heading h2 span,
.formation-number {
  color: var(--accent);
}

.formation-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line-dark);
}

.formation-list li {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  align-items: center;
  gap: clamp(14px, 3vw, 44px);
  padding: clamp(24px, 3vw, 42px) 0;
  border-bottom: 1px solid var(--line-dark);
}

.formation-number,
.formation-school,
.formation-status {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.formation-school {
  margin: 0 0 8px;
  color: var(--accent-soft);
  text-transform: uppercase;
}

.formation-list h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(22px, 3vw, 42px);
  font-weight: 600;
  letter-spacing: -0.045em;
}

.formation-status {
  padding: 8px 14px;
  border: 1px solid rgba(var(--accent-rgb), 0.45);
  border-radius: 999px;
  color: var(--accent-soft);
  letter-spacing: 0.02em;
}

@media (max-width: 600px) {
  .formation-list li {
    grid-template-columns: 30px 1fr;
  }

  .formation-status {
    grid-column: 2;
    justify-self: start;
  }
}
</style>
