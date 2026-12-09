import boxen from 'boxen';
import chalk from 'chalk';

// 1. Tervitus: ümarad nurgad, pealkiri keskel, roosa raam
console.log(boxen(chalk.bold('Tere! Mina olen Mirell.') + '\n' + chalk.gray('multimeedia spetsialist'), {
  title: 'Tutvustus',
  titleAlignment: 'center',
  textAlignment: 'center',
  borderStyle: 'round',
  borderColor: 'magenta',
  padding: 1,
  margin: 1,
}));

// 2. Hoiatus: topeltjoon, kollane taust, tekst paremal
console.log(boxen(chalk.black.bold('HOIATUS: kohv on otsas!'), {
  borderStyle: 'double',
  borderColor: 'yellow',
  backgroundColor: 'yellow',
  textAlignment: 'right',
  padding: { top: 0, bottom: 0, left: 4, right: 4 },
  margin: { left: 4, bottom: 1 },
}));

// 3. Viga: paks raam, punane, pealkiri paremal
console.log(boxen(chalk.red('Faili ei leitud: ') + chalk.underline('kujundus_final_FINAL.psd'), {
  title: 'VIGA',
  titleAlignment: 'right',
  borderStyle: 'bold',
  borderColor: 'red',
  padding: 1,
  margin: 1,
}));

// 4. Edu: klassikaline +--+ raam, roheline, fikseeritud laius
console.log(boxen(chalk.green('✔ Projekt salvestatud\n✔ Pilt eksporditud\n✔ Kõik valmis'), {
  borderStyle: 'classic',
  borderColor: 'green',
  width: 40,
  padding: { left: 2, right: 2 },
  margin: { left: 8, bottom: 1 },
}));

// 5. Vihikuleht: kohandatud märkidest raam, tekst vikerkaarevärvides
const tekst = 'Värvid teevad tuju heaks';
const varvid = [chalk.red, chalk.yellow, chalk.green, chalk.cyan, chalk.blue, chalk.magenta];
const vikerkaar = [...tekst].map((t, i) => varvid[i % varvid.length](t)).join('');
console.log(boxen(vikerkaar, {
  borderStyle: {
    topLeft: '*', topRight: '*', bottomLeft: '*', bottomRight: '*',
    top: '~', bottom: '~', left: '|', right: '|',
  },
  borderColor: 'cyan',
  padding: 1,
  margin: 1,
}));

// 6. Ilma raamita silt: ainult hex-taustavärv ja vahed
console.log(boxen(chalk.hex('#24265d').bold('  DISAIN 2026  '), {
  borderStyle: 'none',
  backgroundColor: '#8383ca',
  padding: 1,
  margin: { top: 1, bottom: 1 },
  float: 'center',
}));
