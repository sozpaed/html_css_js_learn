/* Automatisierte Testsuite für alle 9 Module */
const fs = require('fs');
const path = require('path');

global.window = {
  MODULES: [],
  localStorage: {
    getItem: () => null,
    setItem: () => {}
  }
};

console.log('=== Starte automatische Modul-Prüfung ===');

for (let i = 1; i <= 9; i++) {
  const filePath = path.join(__dirname, '..', 'js', `modul${i}.js`);
  try {
    const code = fs.readFileSync(filePath, 'utf8');
    eval(code);
    console.log(`✓ js/modul${i}.js erfolgreich geladen.`);
  } catch (err) {
    console.error(`❌ Fehler in js/modul${i}.js:`, err.message);
    process.exit(1);
  }
}

const modules = global.window.MODULES;
console.log(`\nGesamtanzahl geladener Module: ${modules.length}`);

if (modules.length !== 9) {
  console.error(`❌ Erwartet: 9 Module, Gefunden: ${modules.length}`);
  process.exit(1);
}

modules.forEach((mod, idx) => {
  const mNum = idx + 1;
  const schritte = mod.schritte || [];
  
  const hasTheorie = schritte.some(s => s.test === true && Array.isArray(s.fragen) && s.fragen.length >= 8);
  const hasPraxis = schritte.some(s => s.g === 'T' || s.kurz === 'Praxis');
  const hasRefl = schritte.some(s => s.reflexion === true && Array.isArray(s.items) && s.items.length >= 5);

  console.log(`  [Modul ${mNum}] ${mod.titel}: ${schritte.length} Schritte (TheorieTest: ${hasTheorie ? '✓' : '❌'}, PraxisTest: ${hasPraxis ? '✓' : '❌'}, Reflexion: ${hasRefl ? '✓' : '❌'})`);

  if (!hasTheorie || !hasPraxis || !hasRefl) {
    console.error(`❌ Modul ${mNum} ist unvollständig!`);
    process.exit(1);
  }
});

console.log('\n=== Alle 9 Module und Prüfungen erfolgreich verifiziert! ===');
