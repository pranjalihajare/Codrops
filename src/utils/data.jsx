export const generateImageData = () => {
const names = ["drift","veil","ember","gleam","bloom","whisper","trace","flicker","driftwood","fold","shroud","ripple","fray","wane","tide","rift","grain","pulse","mist","shard","vapor","glow","flux","spire","whorl","flicker","gleam","shard","trace","crush","veil","clasp","ripple"];


const codes = ["a04","k18","m45","s12","j29","v87","z05","c62","w50","t81","e26","p34","u07","r52","s33","g08","h71","b80","l36","y22","x79","f13","n48","c65","b45","d17","e58","j03","a29","w92","x16","s84","f68"];


let data = [];
for (let i = 0; i < 33; i++) {
const index = i % names.length;
const color = i % 2 === 0 ? "FF3333" : "DC2626";
data.push({
id: i + 1,
name: names[index],
code: codes[index],
imgName: `img${i + 1}.webp`,
url: `/src/assets/img${i + 1}.webp`,
});
}
return data;
};


export const ALL_IMAGES = generateImageData();


export const SECTIONS_DATA = [
{ name: "SHANE WEBER", effect: "effect 01", images: ALL_IMAGES.slice(0, 8) },
{ name: "MANIKA JORGE", effect: "effect 02", images: ALL_IMAGES.slice(8, 24) },
{ name: "ANGELA WONG", effect: "effect 03", images: ALL_IMAGES.slice(24, 32) },
{ name: "KAITO NAKAMO", effect: "effect 04", images: ALL_IMAGES.slice(0, 8) },
];