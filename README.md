# Hagansätras adventskalender — prototyp

En statisk HTML/CSS/JavaScript-adventskalender med en rullningsbar illustrerad gårdskarta, klickbara luckor och dagboksanteckningar. Den kan publiceras på GitHub Pages.

## Prova lokalt

Öppna `index.html` i en modern webbläsare. Ingen byggprocess eller installation behövs.

## Byt bilder

- Ersätt `images/plot-map.png` med din egen tomtbild. Behåll filnamnet så behöver du inte ändra HTML. Kartan är stående och luckornas positioner anges i procent av kartbilden.
- Ersätt `images/day-01-gnomy.png` med en annan bild för lucka 1, eller ändra `image`-värdet för lucka 1 i `js/entries.js`.
- De medföljande Hagansätra- och Gnomy-bilderna är illustrationer, inte uppmätta ritningar eller fotografier.

## Lägg till nästa lucka

Lägg till ett objekt i listan `window.adventEntries` i `js/entries.js` och lägg dagens bild i `images/`: 

```js
{
  number: 2,
  date: "2 december",
  title: "Dagens rubrik",
  text: "Skriv dagboksanteckningen här.",
  image: "images/day-02.jpg",
  alt: "Kort beskrivning av bilden",
  position: { left: 45, top: 60 }
}
```

`left` och `top` anges i procent av kartbildens bredd och höjd. Justera värdena så att den nya luckan hamnar där du vill.

## Publicera på GitHub Pages

Ladda upp filerna i den här katalogstrukturen till ett GitHub-repository och välj GitHub Pages att publicera från repositoryts branch/katalog. Sajten är statisk; lägg därför inte in privata anteckningar eller bilder som inte är avsedda att publiceras.
