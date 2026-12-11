/**
 * EduLearn Gamification Engine (XP, Daily Streaks & Badges)
 */
window.EduLearnGamification = (() => {
  function getTodayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function getStats() {
    const xp = parseInt(localStorage.getItem('edulearnXP') || '0', 10);
    const streak = parseInt(localStorage.getItem('edulearnStreak') || '0', 10);
    const badges = [];
    if (xp >= 25) badges.push('First Lesson');
    if (xp >= 100) badges.push('Fast Learner');
    if (xp >= 250) badges.push('EduLearn Scholar');
    return { xp, streak, badges };
  }

  function recordActivity(xpEarned = 25) {
    const today = getTodayISO();
    const lastActive = localStorage.getItem('edulearnLastActive');
    let streak = parseInt(localStorage.getItem('edulearnStreak') || '0', 10);

    if (lastActive !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      streak = lastActive === yesterday ? streak + 1 : 1;
      localStorage.setItem('edulearnStreak', String(streak));
      localStorage.setItem('edulearnLastActive', today);
    }

    const currentXP = parseInt(localStorage.getItem('edulearnXP') || '0', 10);
    const newXP = currentXP + xpEarned;
    localStorage.setItem('edulearnXP', String(newXP));
    return { xp: newXP, streak };
  }

  return { getStats, recordActivity };
})();
