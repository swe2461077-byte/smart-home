// Vite-ийн base ("/smart-home/") замыг public хавтасны файлын замд нэмнэ.
// GitHub Pages дээр сайт /smart-home/ дэд хаяг дээр ажилладаг тул
// "/images/..." гэж бичвэл сайтын үндэс рүү хандаж 404 болдог.
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");
