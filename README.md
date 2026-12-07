# मराठी वाढदिवस आमंत्रण (React + Tailwind)

स्क्रोल-ॲनिमेशन असलेले एकपानी डिजिटल आमंत्रण. Vite + React (JSX) + Tailwind CSS.

## चालवणे

```bash
npm install
npm run dev      # स्थानिक सर्व्हर
npm run build    # dist/index.html ही एकच स्वयंपूर्ण फाइल तयार होते
```

## माहिती बदलणे

सर्व मजकूर `src/config.js` मध्ये आहे: नावे, तारीख, वेळ, स्थळ, कार्यक्रमांची यादी,
व्हॉट्सअॅप नंबर आणि फोटो (`photos` मध्ये ५ फोटोंचे लिंक टाका).

लग्नपत्रिकेसाठी `eventTitle`, `blessing` आणि `schedule` बदला.

## रचना

- `src/sections/` : प्रत्येक सीन (Hero, Blessing, Memories, Cake, DateScene, Programme, Venue, Rsvp, Finale)
- `src/components/` : Effects (दरवाजे, पाकळ्या, कॉन्फेटी, फटाके), Nav, Ornaments, SceneArt, ui
- `src/lib/engine.js` : स्क्रोलची गुळगुळीत प्रगती (एकच rAF लूप, lerp)
- `tailwind.config.js` : रंग व फॉन्ट; `src/index.css` : काचेचे कार्ड्स, बटणे, ॲनिमेशन्स
