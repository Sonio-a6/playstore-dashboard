const TRANSLATIONS = {
    'en': {
        'clock-label': 'IST TIME',
        'bypass-label': 'Bypass Time Lock (Debug)',
        'kpi-game': 'Game Apps',
        'kpi-other': 'Other Apps',
        'kpi-rating': 'Avg Rating',
        'kpi-installs': 'Total Installs',
        'sidebar-title': 'Refine Dataset',
        'filter-rating': 'Rating Threshold',
        'filter-reviews': 'Minimum Reviews',
        'filter-size': 'Max App Size (MB)',
        'filter-categories': 'Included Categories',
        'chart-title': 'Size vs Rating Analysis',
        'chart-subtitle': 'Bubble size reflects total app installs. Game category highlighted in Pink.',
        'map-title': 'Global Installs by Category',
        'map-subtitle': 'Interactive Choropleth map. Select category to visualize global install distribution.',
        'map-select-label': 'Category',
        'table-title': 'Filtered App Records',
        'th-app': 'App Name',
        'th-category': 'Category',
        'th-rating': 'Rating',
        'th-size': 'Size (MB)',
        'th-reviews': 'Reviews',
        'th-installs': 'Installs',
        'th-subjectivity': 'Avg Subjectivity',
        'status-active': 'DASHBOARD ACTIVE',
        'status-locked': 'GRAPH LOCKED',
        'GAME': 'Game',
        'BEAUTY': 'Beauty',
        'BUSINESS': 'Business',
        'COMICS': 'Comics',
        'COMMUNICATION': 'Communication',
        'DATING': 'Dating',
        'ENTERTAINMENT': 'Entertainment',
        'SOCIAL': 'Social',
        'EVENTS': 'Events',
        'PRODUCTIVITY': 'Productivity',
        'TOOLS': 'Tools',
        'FAMILY': 'Family',
        'PHOTOGRAPHY': 'Photography',
        'NEWS_AND_MAGAZINES': 'News & Magazines',
        'timeline-title': 'Play Store Installs Trend over Time',
        'timeline-subtitle': 'Installs trend aggregated by Month-Year. Shaded regions highlight periods of >20% Month-over-Month growth.',
        'timeline-select-label': 'Category',
        'timeline-th-month': 'Month',
        'timeline-th-installs': 'Installs',
        'timeline-th-growth': 'MoM Growth',
        'timeline-lock-title': 'Visualization Restricted',
        'timeline-lock-msg': 'This interactive installs trend line chart works only between <strong class="highlight-text">6:00 PM IST and 9:00 PM IST</strong>.',
        'timeline-countdown-title': 'TIME UNTIL ACTIVE WINDOW',
        'timeline-lock-note': 'Please use the "Bypass Time Lock" toggle in the header for evaluation.',
        'stacked-title': 'Cumulative Installs Trend (T & P Categories)',
        'stacked-subtitle': 'Stacked area chart visualizing cumulative installations. Shaded months represent >25% MoM growth in any category.',
        'stacked-lock-title': 'Visualization Restricted',
        'stacked-lock-msg': 'This cumulative installs stacked chart works only between <strong class="highlight-text">4:00 PM IST and 6:00 PM IST</strong>.',
        'stacked-countdown-title': 'TIME UNTIL ACTIVE WINDOW',
        'stacked-lock-note': 'Please use the "Bypass Time Lock" toggle in the header for evaluation.',
        'bar-title': 'Average Rating & Reviews Comparison',
        'bar-subtitle': 'Grouped bar chart comparing average rating (left axis) and total reviews (right axis) for the top 10 categories by installs.',
        'bar-lock-title': 'Visualization Restricted',
        'bar-lock-msg': 'This comparative grouped bar chart works only between <strong class="highlight-text">3:00 PM IST and 5:00 PM IST</strong>.',
        'bar-countdown-title': 'TIME UNTIL ACTIVE WINDOW',
        'bar-lock-note': 'Please use the "Bypass Time Lock" toggle in the header for evaluation.',
        'dual-title': 'Installs & Revenue Analysis (Free vs Paid)',
        'dual-subtitle': 'Dual-axis comparison chart of average installs (left column axis) and average revenue (right line axis) for Free vs Paid apps in the top 3 categories.',
        'dual-lock-title': 'Visualization Restricted',
        'dual-lock-msg': 'This installs and revenue comparison chart works only between <strong class="highlight-text">1:00 PM IST and 2:00 PM IST</strong>.',
        'dual-countdown-title': 'TIME UNTIL ACTIVE WINDOW',
        'dual-lock-note': 'Please use the "Bypass Time Lock" toggle in the header for evaluation.'
    },
    'hi': {
        'clock-label': 'आईएसटी समय',
        'bypass-label': 'समय लॉक बायपास (डीबग)',
        'kpi-game': 'गेम ऐप्स',
        'kpi-other': 'अन्य ऐप्स',
        'kpi-rating': 'औसत रेटिंग',
        'kpi-installs': 'कुल इंस्टॉलेशन',
        'sidebar-title': 'डेटा परिष्कृत करें',
        'filter-rating': 'रेटिंग सीमा',
        'filter-reviews': 'न्यूनतम समीक्षाएं',
        'filter-size': 'अधिकतम ऐप आकार (MB)',
        'filter-categories': 'शामिल श्रेणियां',
        'chart-title': 'आकार बनाम रेटिंग विश्लेषण',
        'chart-subtitle': 'बबल का आकार क्ल ऐप इंस्टॉलेशन को मापता है। गेम श्रेणियां ग्लाबी रंग में है।',
        'map-title': 'श्रेणी के अनुसार व्ैश्विक इंस्टॉलेशन',
        'map-subtitle': 'इंटर्कटिव कोरोप्लेथ मानचित्र। व्ैश्विक वितरण के लिए श्रेणी च्मैं।',
        'map-select-label': 'श्रेणी',
        'table-title': 'फ़िल्टर किए गए ऐप रेकॉर्ड',
        'th-app': 'ऐप का नाम',
        'th-category': 'श्रेणी',
        'th-rating': 'रेटिंग',
        'th-size': 'आकार (MB)',
        'th-reviews': 'समीक्षाएं',
        'th-installs': 'इंस्टॉलेशन',
        'th-subjectivity': 'औसत विषयपरकता',
        'status-active': 'डैशबोर्ड सक्रिय',
        'status-locked': 'ग्राय लॉक',
        'GAME': 'गेम',
        'BEAUTY': 'सौंदर्य',
        'BUSINESS': 'व्यापार',
        'COMICS': 'कॉमिक्स',
        'COMMUNICATION': 'संचार',
        'DATING': 'डेटिंग',
        'ENTERTAINMENT': 'मनोरंजन',
        'SOCIAL': 'सामाजिक',
        'EVENTS': 'आयोजन',
        'PRODUCTIVITY': 'उत्पादकता',
        'TOOLS': 'उपकरण',
        'FAMILY': 'परिवार',
        'PHOTOGRAPHY': 'फोटोग्राफी',
        'NEWS_AND_MAGAZINES': 'समाचार और पत्रिकाएं',
        'timeline-title': 'समय के साथ प्ले स्टोर इंस्टॉलेशन का रुझान',
        'timeline-subtitle': 'महीने-वर्ष के अनुसार संकलित इंस्टॉलेशन का रुझान। छायांकित क्षेत्र 20% से अधिक MoM विकास को दर्शाते हैं।',
        'timeline-select-label': 'श्रेणी',
        'timeline-th-month': 'महीना',
        'timeline-th-installs': 'इंस्टॉलेशन',
        'timeline-th-growth': 'MoM विकास',
        'timeline-lock-title': 'विज़ुअलाइज़ेशन प्रतिबंधित',
        'timeline-lock-msg': 'यह इंटर्ऐक्टिव इंस्टॉलेशन ट्रेंड लाइन चार्ट केवल <strong class="highlight-text">शाम 6:00 बजे से रात 9:00 बजे IST</strong> के बीच काम करता है।',
        'timeline-countdown-title': 'सक्रिय समय सीमा तक का समय',
        'timeline-lock-note': 'मूल्यांकन के लिए कृपया हेडर में "Bypass Time Lock" टॉगल का उपयोग करॅं।',
        'stacked-title': 'संचयी इंस्टॉलेशन रुझान (T और P श्रेणियां)',
        'stacked-subtitle': 'संचयी इंस्टॉलेशन को दार्शाने वाला स्टैक्ड एरिया चार्ट। छायांकित महीने किसी में >25% MoM वृद्भि दर्शाते हैं।',
        'stacked-lock-title': 'विज़ुअलाइज़ेशन प्रतिबंधित',
        'stacked-lock-msg': 'यह संचयी इंस्टॉलेशन स्टैक्ड चार्ट केवल <strong class="highlight-text">शाम 4:00 बजे से शाम 6:00 बजे IST</strong> के बीच काम करता है।',
        'stacked-countdown-title': 'सक्रिय समय सीमा तक का समय',
        'stacked-lock-note': 'मूल्यांकन के लिए कृपया हॎडर में "Bypass Time Lock" टॉगल का उपयोग करॅं।',
        'bar-title': 'औसत रेटिंग और समीक्षाओं की तुलना',
        'bar-subtitle': 'ग्रुप्ड बार चार्ट जो इंस्टॉलेशन के आधार पर शीर्ष 10 श्रेणियों के लिए औसत रेटिंग (बायाँ अक्ष) और कुल समीक्षाओं (दायाँ अक्ष) की तुलना करता है٤',
        'bar-lock-msg': 'यह तुलनात्मक बार चार्ट केवल <strong class="highlight-text">दोपहर 3:00 बजे से शाम 5:00 बजे IST</strong> के बीच काम करता है।',
        'bar-countdown-title': 'सक्रिय समय सीमा तक का समय',
        'bar-lock-note': 'मूल्यांकन के लिए कृपया हॎडर में "समय लॉक बायपास" का उपयोक्त करॅं।',
        'dual-title': 'इंस्टॉलेशन औाr राजस्व विश्लेषण (मुफ्त बनाम सशुल्क)',
        'dual-subtitle': 'शीर्ष 3 श्रेणियों में मुफ्त बनाम सशुल्क ऐप्स के लिए औसत इंस्टॉलेशन (बायाँ कॉलम अक्ष) और औसत राजस्व (दायाँ लाइन अक्ष) का दोहरा-अक्ष तुलना चार्ट।',
        'dual-lock-msg': 'यह इंस्टॉलेशन और राजस्व तुलना चार्ट केवल <strong class="highlight-text">दोपहर 1:00 बजे से दोपहर 2:00 बजे IST</strong> के बीच काम करता है।',
        'dual-countdown-title': 'सक्रिय समय सीमा तक का समय',
        'dual-lock-note': 'मूल्यांकन के लिए कृपया हॎडर में "समय लॉक बायपास" का उपयोग करॅं।'
    },
    'ta': {
        'clock-label': 'IST நேரம்',
        'bypass-label': 'நேர பூட்டைத் தவிர் (டீபக்)',
        'kpi-game': 'விளையாட்டு செயலிகள்',
        'kpi-other': 'இதர செயலிகள்',
        'kpi-rating': 'சராசரி மதிப்பீட்டு',
        'kpi-installs': 'மொத்த பதிவிறக்கங்கள்',
        'sidebar-title': 'வடிகட்டவும்',
        'filter-rating': 'மதிப்பீட்டு வரம்பு',
        'filter-reviews': 'குறைந்தப்பட்ட விமர்சனங்கள்',
        'filter-size': 'அதிகப்பட்ச அளவு (MB)',
        'filter-categories': 'சேர்க்கப்பட்ட பிரிவுகள்',
        'chart-title': 'அளவு மற்றும் மதிப்பீடு பகுப்பாய்வு',
        'chart-subtitle': 'குமிழி அளவு மொத்த பதிவிறக்கங்களை குறிக்கிறது. விளையாட்டு பிரிவு இளஞ்சிவப்பு நிறத்தில் சிறப்பிக்கப்பட்டுள்ளது.',
        'map-title': 'பிரிவு வாரியாக உலகளாவிய பதிவிறக்கம்',
        'map-subtitle': 'உலகளாவிய பதிவிறக்க பரவலைக் காண ஒரு பிரிவைத் தேர்ந்தெடுக்கவும்.',
        'map-select-label': 'பிரிவு',
        'table-title': 'வடிகட்டப்பட்ட பதிவுகள்',
        'th-app': 'செயலியின் பெயர்',
        'th-category': 'பிரிவு',
        'th-rating': 'மதிப்பீட்டு',
        'th-size': 'அளவு (MB)',
        'th-reviews': 'விமர்சனங்கள்',
        'th-installs': 'பதிவிறக்கங்கள்',
        'th-subjectivity': 'சராசரி அகம்சார் தன்மை',
        'status-active': 'டாஷ்போர்டு செயலில் உள்ளது',
        'status-locked': 'வரைபடம் பூட்டப்பட்டுள்ளது',
        'GAME': 'விளையாட்டு',
        'BEAUTY': 'அழகு',
        'BUSINESS': 'வணிகம்',
        'COMICS': 'காமிக்ஸ்',
        'COMMUNICATION': 'தொடர்பு',
        'DATING': 'டேட்டிங்',
        'ENTERTAINMENT': 'பொழுதுபோக்கு',
        'SOCIAL': 'சமூகம்',
        'EVENTS': 'நிகழ்வுகள்',
        'PRODUCTIVITY': 'உற்பத்தித்திறன்',
        'TOOLS': 'கருவிகள்',
        'FAMILY': 'குடும்பம்',
        'PHOTOGRAPHY': 'புகைப்படம்',
        'NEWS_AND_MAGAZINES': 'செய்திகள் மற்றும் ஊடகங்கள்',
        'timeline-title': 'காலவரிசையில் மொத்த பதிவிறக்கங்கள்',
        'timeline-subtitle': 'மாதம்-ஆண்டு வாரியாக பதிவிறக்கம். >20% வளர்ச்சியை நிழலிட்ட பகுதிகள் காட்டுகின்றன.',
        'timeline-select-label': 'பிரிவு',
        'timeline-th-month': 'மாதம்',
        'timeline-th-installs': 'பதிவிறக்கங்கள்',
        'timeline-th-growth': 'மாத வளர்ச்சி',
        'timeline-lock-title': 'காட்சி வலையறுக்கப்பட்டுள்ளது',
        'timeline-lock-msg': 'இந்த இன்ட்ராக்டிவ் பதிவிறக்க வரைபடம் <strong class="highlight-text">மாலை 6:00 முதல் இர஌up 9:00 மணி வரை IST</strong> மட்டுமே வேலை செய்யும்.',
        'timeline-countdown-title': 'செயலில் இருக்கும் நேரம் வரை கால அளவு',
        'timeline-lock-note': 'மதிப்பாய்வு செய்ய தயவுசெய்து மேல் பகுதியில் உள்ள "Bypass Time Lock" பொத்தானை பயன்படுத்தவும்.',
        'stacked-title': 'கூட்டு பதிவிறக்கங்கள் போக்கு (T & P பிரிவுகள்)',
        'stacked-subtitle': 'கூட்டு பதிவிறக்கங்களை௅ காட்டும் ஸ்டேக் செய்யப்பட்ட பகுதி வரைபடம். நிழலிட்ட மாதங்கள் ஏதேனும் ஒரு பில் >25% மாத வளர்ச்சியை குறிக்கும்.',
        'stacked-lock-title': 'காட்சி வரம்பிடப்பட்டுள்ளது',
        'stacked-lock-msg': 'இந்த கூட்டு பதிவிறக்கங்களின் வரைபடம் <strong class="highlight-text">மாலை 4:00 முதல் மாலை 6:00 மணி வரை IST</strong> மட்டுமே வேலை செய்யும்.',
        'stacked-countdown-title': 'செயலில் இருக்கும் நேரம் வரை கால அளவு',
        'stacked-lock-note': 'மதிப்பாய்வு செய்ய தயவுசெய்து மேல் பகுதியில் உள்ள "Bypass Time Lock" பொத்தானை பயன்படுத்தவும்.',
        'bar-title': 'சராசரி மதிப்பீட்டு மற்றும் விமர்சனங்களின் ஒப்பீட்டு',
        'bar-subtitle': 'பதிவிறக்கங்களின்படி முதல் 10 பிரிவுகள௃க்கு சராசரி மதிப்பீடு (இடது அச்சு) மற்றும் மொத்த விமர்சனங்களை (வலது அச்சு) ஒப்பிடும் பட்டை வரைபடம்.',
        'bar-lock-msg': 'இந்த ஒப்பீட்டு பட்டை வரைபடம் <strong class="highlight-text">மதியம் 3:00 முதல் மாலை 5:00 மணி வரை IST</strong> மட்டுமே வேலை செய்யும்.',
        'bar-countdown-title': 'செயலில் இருக்கும் நேரம் வரை கால அளவு',
        'bar-lock-note': 'மதிப்பாய்வு செய்ய தயவுசெய்து மேல் பகுதியில் உள்ள "Bypass Time Lock" பொத்தானை பயன்படுத்தவும்.',
        'dual-title': 'பதிவிறக்கங்கள் & வருவாய் பகுப்பாய்வு (இலகசம் அல்லது கட்டணம்)',
        'dual-subtitle': 'முதல் 3 பிரிவுகளில் இலகசம் மற்றும் கட்டண செயலிகளுக்கான சராசரி பதிவிறக்கங்கள் (இடது நெடுவரிசெ அச்சு) மற்றும் சராசரி வருவாய் (வலது கோடு அச்சு) ஒப்பீட்டு வரைபடம்.',
        'dual-lock-title': 'காட்சி வரம்பிடப்பட்டுள்ளது',
        'dual-lock-msg': 'இந்த பதிவிறக்கங்கள் மற்றும் வரைபடம் மதியம் 1:00 முதல் மதியம் 2:00 மணி வரை IST மட்டுமே வேலை செய்யும்.',
        'dual-countdown-title': 'செயலில் இருக்கும் நேரம் வரை கால அளவு',
        'dual-lock-note': 'மதிப்பாய்வு செய்ய தயவுசெய்து மேல் பகுதியில் உள்ள "Bypass Time Lock" பொத்தானை பயன்படுத்தவும்.'
    },
    'de': {
        'clock-label': 'IST-ZEIT',
        'bypass-label': 'Zeitsperre umgehen (Debug)',
        'kpi-game': 'Spiel-Apps',
        'kpi-other': 'Andere Apps',
        'kpi-rating': 'Avg. Bewertung',
        'kpi-installs': 'Gesamtinstallationen',
        'sidebar-title': 'Datensatz verfeinern',
        'filter-rating': 'Bewertungsgrenze',
        'filter-reviews': 'Mindestbewertungen',
        'filter-size': 'Maximale App-Größe (MB)',
        'filter-categories': 'Enthaltene Kategorien',
        'chart-title': 'Größe vs. Bewertung',
        'chart-subtitle': 'Die Blase spiegelt die App-Installationen wider. Spielkategorie in Rosa.',
        'map-title': 'Globale Installationen',
        'map-subtitle': 'Wählen Sie eine Kategorie, um die Verteilung zu visualisieren.',
        'map-select-label': 'Kategorie',
        'table-title': 'Gefilterte Apps',
        'th-app': 'App-Name',
        'th-category': 'Kategorie',
        'th-rating': 'Bewertung',
        'th-size': 'Größe (MB)',
        'th-reviews': 'Bewertungen',
        'th-installs': 'Installationen',
        'th-subjectivity': 'Avg. Subjektivität',
        'status-active': 'DASHBOARD AKTIV',
        'status-locked': 'GRAFIK SPERRE',
        'GAME': 'Spiel',
        'BEAUTY': 'Schönheit',
        'BUSINESS': 'Geschäft',
        'COMICS': 'Comics',
        'COMMUNICATION': 'Kommunikation',
        'DATING': 'Partnersuche',
        'ENTERTAINMENT': 'Unterhaltung',
        'SOCIAL': 'Sozial',
        'EVENTS': 'Veranstaltungen',
        'PRODUCTIVITY': 'Produktivität',
        'TOOLS': 'Werkzeuge',
        'FAMILY': 'Familie',
        'PHOTOGRAPHY': 'Fotografie',
        'NEWS_AND_MAGAZINES': 'Nachrichten & Zeitschriften',
        'timeline-title': 'Play Store Installationstrend im Zeitverlauf',
        'timeline-subtitle': 'Installationstrend aggregiert nach Monat-Jahr. Schattierte Bereiche heben Perioden mit >20% Wachstum im Vergleich zum Vormonat hervor.',
        'timeline-select-label': 'Kategorie',
        'timeline-th-month': 'Monat',
        'timeline-th-installs': 'Installationen',
        'timeline-th-growth': 'MoM-Wachstum',
        'timeline-lock-title': 'Visualisierung eingeschränkt',
        'timeline-lock-msg': 'Dieses interaktive Installationstrenddiagramm funktioniert nur zwischen <strong class="highlight-text">18:00 Uhr IST und 21:00 Uhr IST</strong>.',
        'timeline-countdown-title': 'ZEIT BIS ZUM AKTIVEN ZEITFENSTER',
        'timeline-lock-note': 'Bitte verwenden Sie die Funktion "Zeitsperre umgehen" in der Kopfzeile zur Bewertung.',
        'stacked-title': 'Kumulativer Installationstrend (T- & P-Kategorien)',
        'stacked-subtitle': 'Gestapeltes Flächendiagramm zur Visualisierung kumulativer Installationen. Schattierte Monate stehen für >25 % MoM-Wachstum in einer beliebigen Kategorie.',
        'stacked-lock-title': 'Visualisierung eingeschränkt',
        'stacked-lock-msg': 'Dieses gestapelte Diagramm für kumulative Installationen funktioniert nur zwischen <strong class="highlight-text">16:00 Uhr IST und 18:00 Uhr IST</strong>.',
        'stacked-countdown-title': 'ZEIT BIS ZUM AKTIVEN ZEITFENSTER',
        'stacked-lock-note': 'Bitte verwenden Sie die Funktion "Zeitsperre umgehen" in der Kopfzeile zur Bewertung.',
        'bar-title': 'Durchschnittliche Bewertung & Rezensionen im Vergleich',
        'bar-subtitle': 'Gruppiertes Balkendiagramm zum Vergleich der durchschnittlichen Bewertung (linke Achse) und der gesamten Rezensionen (rechte Achse) für die Top 10 Kategorien nach Installationen.',
        'bar-lock-title': 'Visualisierung eingeschränkt',
        'bar-lock-msg': 'Dieses vergleichende gruppierte Balkendiagramm funktioniert nur zwischen <strong class="highlight-text">15:00 Uhr IST und 17:00 Uhr IST</strong>.',
        'bar-countdown-title': 'ZEIT BIS ZUM AKTIVEN ZEITFENSTER',
        'bar-lock-note': 'Bitte verwenden Sie die Funktion "Zeitsperre umgehen" in der Kopfzeile zur Bewertung.',
        'dual-title': 'Installationen & Umsatzanalyse (Kostenlos vs. Kostenpflichtig)',
        'dual-subtitle': 'Doppelachsiges Vergleichsdiagramm der durchschnittlichen Installationen (linke Spaltenachse) und des durchschnittlichen Umsatzes (rechte Linienachse) für kostenlose vs. kostenpflichtige Apps in den Top 3 Kategorien.',
        'dual-lock-title': 'Visualisierung eingeschränkt',
        'dual-lock-msg': 'Dieses Vergleichsdiagramm für Installationen und Umsatz funktioniert nur zwischen <strong class="highlight-text">13:00 Uhr IST und 14:00 Uhr IST</strong>.',
        'dual-countdown-title': 'ZEIT BIS ZUM AKTIVEN ZEITFENSTER',
        'dual-lock-note': 'Bitte verwenden Sie die Funktion "Zeitsperre umgehen" in der Kopfzeile zur Bewertung.'
    }
};

const CATEGORY_COLORS = {
    'GAME': '#ff69b4',          
    'BEAUTY': '#00d2ff',        
    'BUSINESS': '#00e676',      
    'DATING': '#ffb300',        
    'COMMUNICATION': '#8b5cf6',  
    'COMICS': '#ec4899',        
    'ENTERTAINMENT': '#f97316',  
    'SOCIAL': '#3b82f6',        
    'EVENTS': '#14b8a6'         
};

let bypassTimeLock = false;
let selectedCategories = [];
let chartInstance = null;
let currentMapCategory = null;
let currentTimelineCategory = null;
let timelineChartInstance = null;
let stackedChartInstance = null;
let barChartInstance = null;
let dualAxisChartInstance = null;
let currentLanguage = 'en'; 

document.addEventListener("DOMContentLoaded", () => {
    initTimeLockControls();
    initFilterControls();
    initLanguageSwitcher();
    initMapControls();
    initTimelineControls();
    initStackedChart();
    initBarChart();
    initDualAxisChart();
    updateDashboard();

    setInterval(tickTime, 1000);
    tickTime(); 
});

function initLanguageSwitcher() {
    const langSelect = document.getElementById("app-language-select");
    if (langSelect) {
        langSelect.addEventListener("change", (e) => {
            currentLanguage = e.target.value;
            applyLanguage();
        });
    }
}

function tickTime() {

    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istOffset = 5.5 * 60 * 60 * 1000;
    const istDate = new Date(utcTime + istOffset);

    let hours = istDate.getHours();
    const minutes = istDate.getMinutes();
    const seconds = istDate.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const pad = (num) => String(num).padStart(2, '0');

    const timeString = `${pad(displayHours)}:${pad(minutes)}:${pad(seconds)} ${ampm}`;
    const clockElem = document.getElementById("ist-clock-value");
    if (clockElem) {
        clockElem.textContent = timeString;
    }

    const currentMinutesOfDay = hours * 60 + minutes;

    const lockScreen = document.getElementById("lock-screen");
    const dashboardContent = document.getElementById("dashboard-content");
    if (lockScreen) lockScreen.classList.add("hidden");
    if (dashboardContent) dashboardContent.classList.remove("hidden");

    const startMinutesBubble = 17 * 60; 
    const endMinutesBubble = 19 * 60;   

    const isWithinBubbleWindow = (currentMinutesOfDay >= startMinutesBubble && currentMinutesOfDay < endMinutesBubble);
    const isBubbleUnlocked = isWithinBubbleWindow || bypassTimeLock;

    const bubbleLockOverlay = document.getElementById("chart-lock-overlay");
    const bubbleCanvas = document.getElementById("bubble-chart-canvas");

    if (isBubbleUnlocked) {
        if (bubbleLockOverlay) bubbleLockOverlay.classList.add("hidden");
        if (bubbleCanvas) bubbleCanvas.classList.remove("hidden");
    } else {
        if (bubbleLockOverlay) bubbleLockOverlay.classList.remove("hidden");
        if (bubbleCanvas) bubbleCanvas.classList.add("hidden");
        updateCountdown(hours, minutes, seconds);
    }

    const statusBadge = document.getElementById("dashboard-status-badge");
    const statusText = document.getElementById("status-badge-text");
    const dict = TRANSLATIONS[currentLanguage] || TRANSLATIONS['en'];
    if (statusBadge && statusText) {
        if (isBubbleUnlocked) {
            statusBadge.className = "status-indicator-badge active";
            statusText.textContent = dict['status-active'] || "DASHBOARD ACTIVE";
        } else {
            statusBadge.className = "status-indicator-badge locked";
            statusText.textContent = dict['status-locked'] || "GRAPH LOCKED";
        }
    }

    const startMinutesMap = 18 * 60; 
    const endMinutesMap = 20 * 60;   

    const isWithinMapWindow = (currentMinutesOfDay >= startMinutesMap && currentMinutesOfDay < endMinutesMap);
    const isMapUnlocked = isWithinMapWindow || bypassTimeLock;

    const mapLockOverlay = document.getElementById("map-lock-overlay");
    const mapCanvas = document.getElementById("choropleth-map-canvas");

    if (isMapUnlocked) {
        if (mapLockOverlay) mapLockOverlay.classList.add("hidden");
        if (mapCanvas) mapCanvas.classList.remove("hidden");
    } else {
        if (mapLockOverlay) mapLockOverlay.classList.remove("hidden");
        if (mapCanvas) mapCanvas.classList.add("hidden");
        updateMapCountdown(hours, minutes, seconds);
    }

    const startMinutesTimeline = 18 * 60; 
    const endMinutesTimeline = 21 * 60;   

    const isWithinTimelineWindow = (currentMinutesOfDay >= startMinutesTimeline && currentMinutesOfDay < endMinutesTimeline);
    const isTimelineUnlocked = isWithinTimelineWindow || bypassTimeLock;

    const timelineLockOverlay = document.getElementById("timeline-lock-overlay");
    const timelineCanvas = document.getElementById("timeline-chart-canvas");

    if (isTimelineUnlocked) {
        if (timelineLockOverlay) timelineLockOverlay.classList.add("hidden");
        if (timelineCanvas) timelineCanvas.classList.remove("hidden");
    } else {
        if (timelineLockOverlay) timelineLockOverlay.classList.remove("hidden");
        if (timelineCanvas) timelineCanvas.classList.add("hidden");
        updateTimelineCountdown(hours, minutes, seconds);
    }

    const startMinutesStacked = 16 * 60; 
    const endMinutesStacked = 18 * 60;   

    const isWithinStackedWindow = (currentMinutesOfDay >= startMinutesStacked && currentMinutesOfDay < endMinutesStacked);
    const isStackedUnlocked = isWithinStackedWindow || bypassTimeLock;

    const stackedLockOverlay = document.getElementById("stacked-lock-overlay");
    const stackedCanvas = document.getElementById("stacked-chart-canvas");

    if (isStackedUnlocked) {
        if (stackedLockOverlay) stackedLockOverlay.classList.add("hidden");
        if (stackedCanvas) stackedCanvas.classList.remove("hidden");
    } else {
        if (stackedLockOverlay) stackedLockOverlay.classList.remove("hidden");
        if (stackedCanvas) stackedCanvas.classList.add("hidden");
        updateStackedCountdown(hours, minutes, seconds);
    }
    const startMinutesBar = 15 * 60; 
    const endMinutesBar = 17 * 60;   

    const isWithinBarWindow = (currentMinutesOfDay >= startMinutesBar && currentMinutesOfDay < endMinutesBar);
    const isBarUnlocked = isWithinBarWindow || bypassTimeLock;

    const barLockOverlay = document.getElementById("bar-lock-overlay");
    const barCanvas = document.getElementById("bar-chart-canvas");

    if (isBarUnlocked) {
        if (barLockOverlay) barLockOverlay.classList.add("hidden");
        if (barCanvas) barCanvas.classList.remove("hidden");
    } else {
        if (barLockOverlay) barLockOverlay.classList.remove("hidden");
        if (barCanvas) barCanvas.classList.add("hidden");

        updateBarCountdown(hours, minutes, seconds);
    }

    const barLockTitle = document.getElementById("i18n-bar-lock-title");
    if (barLockTitle) {
        barLockTitle.textContent = currentLanguage === 'hi' ? 'विज़ुअलाइज़ेशन प्रतिबंधित' : 
                                   currentLanguage === 'de' ? 'Visualisierung eingeschränkt' : 
                                   currentLanguage === 'ta' ? 'காட்சி வரம்பிடப்பட்டுள்ளது' : 
                                   'Visualization Restricted';
    }
    const barLockMsg = document.getElementById("i18n-bar-lock-msg");
    if (barLockMsg) {
        barLockMsg.innerHTML = currentLanguage === 'hi' ? 'यह तुलनात्मक बार चार्ट केवल <strong class="highlight-text">दोपहर 3:00 बजे से शाम 5:00 बजे IST</strong> के बीच काम करता है।' :
                                currentLanguage === 'de' ? 'Dieses vergleichende gruppierte Balkendiagramm funktioniert nur zwischen <strong class="highlight-text">15:00 Uhr IST und 17:00 Uhr IST</strong>.' :
                                currentLanguage === 'ta' ? 'இந்த ஒப்பீட்டு பட்டை வரைபடம் <strong class="highlight-text">மதியம் 3:00 முதல் மாலை 5:00 மணி வரை IST</strong> மட்டுமே வேலை செய்யும்.' :
                                'This comparative grouped bar chart works only between <strong class="highlight-text">3:00 PM IST and 5:00 PM IST</strong>.';
    }
    const barLockTitleCountdown = document.getElementById("i18n-bar-countdown-title");
    if (barLockTitleCountdown) {
        barLockTitleCountdown.textContent = currentLanguage === 'hi' ? 'सक्रिय समय सीमा तक का समय' : 
                                             currentLanguage === 'de' ? 'ZEIT BIS ZUM AKTIVEN ZEITFENSTER' : 
                                             currentLanguage === 'ta' ? 'செயலில் இருக்கும் நேரம் வரை கால அளவு' : 
                                             'TIME UNTIL ACTIVE WINDOW';
    }
    const barLockNote = document.getElementById("i18n-bar-lock-note");
    if (barLockNote) {
        barLockNote.textContent = currentLanguage === 'hi' ? 'मूल्यांकन के लिए कृपया हेडर में "समय लॉक बायपास" का उपयोग करें।' :
                                   currentLanguage === 'de' ? 'Bitte verwenden Sie die "Zeitsperre umgehen"-Schaltfläche in der Kopfzeile zur Bewertung.' :
                                   currentLanguage === 'ta' ? 'மதிப்பீட்டிற்கு மேலே உள்ள "நேர பூட்டைத் தவிர்" என்பதை பயன்படுத்தவும்.' :
                                   'Please use the "Bypass Time Lock" toggle in the header for evaluation.';
    }

    const startMinutesDual = 13 * 60; 
    const endMinutesDual = 14 * 60;   

    const isWithinDualWindow = (currentMinutesOfDay >= startMinutesDual && currentMinutesOfDay < endMinutesDual);
    const isDualUnlocked = isWithinDualWindow || bypassTimeLock;

    const dualLockOverlay = document.getElementById("dual-axis-lock-overlay");
    const dualCanvas = document.getElementById("dual-axis-canvas");

    if (isDualUnlocked) {
        if (dualLockOverlay) dualLockOverlay.classList.add("hidden");
        if (dualCanvas) dualCanvas.classList.remove("hidden");
    } else {
        if (dualLockOverlay) dualLockOverlay.classList.remove("hidden");
        if (dualCanvas) dualCanvas.classList.add("hidden");

        updateDualCountdown(hours, minutes, seconds);
    }

    const dualLockTitle = document.getElementById("i18n-dual-lock-title");
    if (dualLockTitle) {
        dualLockTitle.textContent = currentLanguage === 'hi' ? 'विज़ुअलाइज़ेशन प्रतिबंधित' : 
                                    currentLanguage === 'de' ? 'Visualisierung eingeschränkt' : 
                                    currentLanguage === 'ta' ? 'காட்சி வரம்பிடப்பட்டுள்ளது' : 
                                    'Visualization Restricted';
    }
    const dualLockMsg = document.getElementById("i18n-dual-lock-msg");
    if (dualLockMsg) {
        dualLockMsg.innerHTML = currentLanguage === 'hi' ? 'यह इंस्टॉलेशन और राजस्व तुलना चार्ट केवल <strong class="highlight-text">दोपहर 1:00 बजे से दोपहर 2:00 बजे IST</strong> के बीच काम करता है।' :
                                currentLanguage === 'de' ? 'Dieses Vergleichsdiagramm für Installationen und Umsatz funktioniert nur zwischen <strong class="highlight-text">13:00 Uhr IST und 14:00 Uhr IST</strong>.' :
                                currentLanguage === 'ta' ? 'இந்த பதிவிறக்கங்கள் மற்றும் வருவாய் ஒப்பீட்டு வரைபடம் <strong class="highlight-text">மதியம் 1:00 முதல் மதியம் 2:00 மணி வரை IST</strong> மட்டுமே வேலை செய்யும்.' :
                                'This installs and revenue comparison chart works only between <strong class="highlight-text">1:00 PM IST and 2:00 PM IST</strong>.';
    }
    const dualLockTitleCountdown = document.getElementById("i18n-dual-countdown-title");
    if (dualLockTitleCountdown) {
        dualLockTitleCountdown.textContent = currentLanguage === 'hi' ? 'सक्रिय समय सीमा तक का समय' : 
                                             currentLanguage === 'de' ? 'ZEIT BIS ZUM AKTIVEN ZEITFENSTER' : 
                                             currentLanguage === 'ta' ? 'செயலில் இருக்கும் நேரம் வரை கால அளவு' : 
                                             'TIME UNTIL ACTIVE WINDOW';
    }
    const dualLockNote = document.getElementById("i18n-dual-lock-note");
    if (dualLockNote) {
        dualLockNote.textContent = currentLanguage === 'hi' ? 'मूल्यांकन के लिए कृपया हेडर में "समय लॉक बायपास" का उपयोग करें।' :
                                   currentLanguage === 'de' ? 'Bitte verwenden Sie die "Zeitsperre umgehen"-Schaltfläche in der Kopfzeile zur Bewertung.' :
                                   currentLanguage === 'ta' ? 'மதிப்பீட்டிற்கு மேலே உள்ள "நேர பூட்டைத் தவிர்" என்பதை பயன்படுத்தவும்.' :
                                   'Please use the "Bypass Time Lock" toggle in the header for evaluation.';
    }
}

function updateCountdown(hours, minutes, seconds) {
    const currentSecs = hours * 3600 + minutes * 60 + seconds;
    const targetSecs = 17 * 3600; 

    let diffSecs = 0;

    if (currentSecs < targetSecs) {

        diffSecs = targetSecs - currentSecs;
    } else {

        diffSecs = (24 * 3600 - currentSecs) + targetSecs;
    }

    const h = Math.floor(diffSecs / 3600);
    const m = Math.floor((diffSecs % 3600) / 60);
    const s = diffSecs % 60;

    const pad = (num) => String(num).padStart(2, '0');
    document.getElementById("countdown-timer").textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function updateStackedCountdown(hours, minutes, seconds) {
    const currentSecs = hours * 3600 + minutes * 60 + seconds;
    const targetSecs = 16 * 3600; 

    let diffSecs = 0;

    if (currentSecs < targetSecs) {
        diffSecs = targetSecs - currentSecs;
    } else {
        diffSecs = (24 * 3600 - currentSecs) + targetSecs;
    }

    const h = Math.floor(diffSecs / 3600);
    const m = Math.floor((diffSecs % 3600) / 60);
    const s = diffSecs % 60;

    const pad = (num) => String(num).padStart(2, '0');
    const timerElem = document.getElementById("stacked-countdown-timer");
    if (timerElem) {
        timerElem.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
}

function updateBarCountdown(hours, minutes, seconds) {
    const currentSecs = hours * 3600 + minutes * 60 + seconds;
    const targetSecs = 15 * 3600; 

    let diffSecs = 0;

    if (currentSecs < targetSecs) {
        diffSecs = targetSecs - currentSecs;
    } else {
        diffSecs = (24 * 3600 - currentSecs) + targetSecs;
    }

    const h = Math.floor(diffSecs / 3600);
    const m = Math.floor((diffSecs % 3600) / 60);
    const s = diffSecs % 60;

    const pad = (num) => String(num).padStart(2, '0');
    const timerElem = document.getElementById("bar-countdown-timer");
    if (timerElem) {
        timerElem.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
}

function updateDualCountdown(hours, minutes, seconds) {
    const currentSecs = hours * 3600 + minutes * 60 + seconds;
    const targetSecs = 13 * 3600; 

    let diffSecs = 0;

    if (currentSecs < targetSecs) {
        diffSecs = targetSecs - currentSecs;
    } else {
        diffSecs = (24 * 3600 - currentSecs) + targetSecs;
    }

    const h = Math.floor(diffSecs / 3600);
    const m = Math.floor((diffSecs % 3600) / 60);
    const s = diffSecs % 60;

    const pad = (num) => String(num).padStart(2, '0');
    const timerElem = document.getElementById("dual-axis-countdown-timer");
    if (timerElem) {
        timerElem.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
}

function initTimeLockControls() {
    const bypassCheckbox = document.getElementById("bypass-time-checkbox");
    bypassCheckbox.addEventListener("change", (e) => {
        bypassTimeLock = e.target.checked;
        tickTime(); 
        if (bypassTimeLock) {

            setTimeout(() => {
                if (chartInstance) {
                    chartInstance.destroy();
                    chartInstance = null;
                }
                if (timelineChartInstance) {
                    timelineChartInstance.destroy();
                    timelineChartInstance = null;
                }
                if (stackedChartInstance) {
                    stackedChartInstance.destroy();
                    stackedChartInstance = null;
                }
                if (barChartInstance) {
                    barChartInstance.destroy();
                    barChartInstance = null;
                }
                if (dualAxisChartInstance) {
                    dualAxisChartInstance.destroy();
                    dualAxisChartInstance = null;
                }
                updateDashboard();
                updateMap(); 
                updateTimelineChart(); 
                updateStackedChart(); 
                updateBarChart(); 
                updateDualAxisChart(); 
            }, 100);
        }
    });
}

function initFilterControls() {

    const categories = ['GAME', 'BEAUTY', 'BUSINESS', 'COMICS', 'COMMUNICATION', 'DATING', 'ENTERTAINMENT', 'SOCIAL', 'EVENTS'];
    selectedCategories = [...categories]; 

    rebuildSidebarCheckboxes(true); 

    const ratingSlider = document.getElementById("filter-rating");
    ratingSlider.addEventListener("input", (e) => {
        document.getElementById("rating-val").textContent = `> ${parseFloat(e.target.value).toFixed(1)}`;
        updateDashboard();
    });

    const reviewsSlider = document.getElementById("filter-reviews");
    reviewsSlider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        document.getElementById("reviews-val").textContent = `> ${formatCompact(val)}`;
        updateDashboard();
    });

    const sizeSlider = document.getElementById("filter-size");
    sizeSlider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        document.getElementById("size-val").textContent = `${val} MB`;
        updateDashboard();
    });
}

function rebuildSidebarCheckboxes(initialCheckAll = false) {
    const categories = ['GAME', 'BEAUTY', 'BUSINESS', 'COMICS', 'COMMUNICATION', 'DATING', 'ENTERTAINMENT', 'SOCIAL', 'EVENTS'];
    const container = document.getElementById("categories-checkboxes");
    if (!container) return;

    const checkedStates = {};
    categories.forEach(cat => {
        const checkboxElem = document.getElementById(`checkbox-${cat}`);
        if (initialCheckAll) {
            checkedStates[cat] = true;
        } else {
            checkedStates[cat] = checkboxElem ? checkboxElem.checked : true;
        }
    });

    container.innerHTML = "";

    categories.sort((a, b) => {
        if (a === 'GAME') return -1;
        if (b === 'GAME') return 1;
        return a.localeCompare(b);
    });

    categories.forEach(cat => {
        const count = window.PLAYSTORE_DATA ? window.PLAYSTORE_DATA.filter(app => app.Category === cat).length : 0;
        const dict = TRANSLATIONS[currentLanguage] || {};
        const translatedName = dict[cat] || cat;

        const wrapper = document.createElement("div");
        wrapper.className = `category-checkbox-wrapper ${cat.toLowerCase() === 'game' ? 'game-wrapper' : ''}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = `checkbox-${cat}`;
        checkbox.checked = checkedStates[cat];
        checkbox.value = cat;

        const label = document.createElement("label");
        label.htmlFor = `checkbox-${cat}`;
        label.innerHTML = `
            <span>${translatedName} <small style="color: var(--text-muted); font-size: 11px;">(${cat})</small></span>
            <span class="category-count">${count}</span>
        `;

        checkbox.addEventListener("change", (e) => {
            if (e.target.checked) {
                if (!selectedCategories.includes(cat)) selectedCategories.push(cat);
            } else {
                selectedCategories = selectedCategories.filter(c => c !== cat);
            }
            updateDashboard();
        });

        wrapper.appendChild(checkbox);
        wrapper.appendChild(label);
        container.appendChild(wrapper);
    });
}

function updateDashboard() {
    if (!window.PLAYSTORE_DATA) return;

    const ratingThreshold = parseFloat(document.getElementById("filter-rating").value);
    const minReviews = parseInt(document.getElementById("filter-reviews").value);
    const maxSize = parseInt(document.getElementById("filter-size").value);

    const filteredData = window.PLAYSTORE_DATA.filter(app => {
        return app.Rating >= ratingThreshold &&
               app.Reviews >= minReviews &&
               app.SizeMB <= maxSize &&
               selectedCategories.includes(app.Category);
    });

    const gameCount = filteredData.filter(app => app.Category === 'GAME').length;
    const otherCount = filteredData.length - gameCount;
    const avgRating = filteredData.length > 0 ? (filteredData.reduce((sum, app) => sum + app.Rating, 0) / filteredData.length) : 0;
    const totalInstalls = filteredData.reduce((sum, app) => sum + app.Installs, 0);

    document.getElementById("kpi-game-count").textContent = gameCount;
    document.getElementById("kpi-other-count").textContent = otherCount;
    document.getElementById("kpi-avg-rating").textContent = avgRating.toFixed(2);
    document.getElementById("kpi-total-installs").textContent = formatCompact(totalInstalls);

    updateTable(filteredData);

    renderChart(filteredData);
}

function updateTable(data) {
    const tableBody = document.getElementById("data-table-body");
    const countIndicator = document.getElementById("table-record-count");

    countIndicator.textContent = currentLanguage === 'hi' ? `दिखा रहा है ${data.length} ऐप्स` : 
                                 currentLanguage === 'de' ? `Zeige ${data.length} Apps` : 
                                 `Showing ${data.length} apps`;

    tableBody.innerHTML = "";

    if (data.length === 0) {
        const emptyMsg = currentLanguage === 'hi' ? 'कोई मेल खाने वाला ऐप नहीं मिला। फ़िल्टर बदलें।' :
                           currentLanguage === 'de' ? 'Keine passenden Apps gefunden. Filter anpassen.' :
                           'No matching apps found. Try adjusting the filters.';
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 30px;">${emptyMsg}</td></tr>`;
        return;
    }

    data.forEach(app => {
        const tr = document.createElement("tr");
        if (app.Category === 'GAME') {
            tr.className = "game-highlight";
        }

        const dict = TRANSLATIONS[currentLanguage];
        const translatedCat = (dict && dict[app.Category]) ? dict[app.Category] : app.Category;
        const catBadge = app.Category === 'GAME' ? `<span class="game-badge">${translatedCat}</span>` : `<span class="standard-badge">${translatedCat}</span>`;

        tr.innerHTML = `
            <td style="font-weight: 500;">${app.App}</td>
            <td>${catBadge}</td>
            <td style="font-weight: 600; color: var(--accent-yellow);"><i class="fa-solid fa-star" style="font-size:11px;"></i> ${app.Rating.toFixed(1)}</td>
            <td>${app.SizeMB} MB</td>
            <td>${app.Reviews.toLocaleString()}</td>
            <td>${app.Installs.toLocaleString()}+</td>
            <td>${app.AvgSubjectivity.toFixed(3)}</td>
        `;
        tableBody.appendChild(tr);
    });
}

function renderChart(data) {
    const chartDiv = document.getElementById("bubble-chart-canvas");

    const categoriesInFiltered = [...new Set(data.map(app => app.Category))];

    const dict = TRANSLATIONS[currentLanguage] || {};

    const series = categoriesInFiltered.map(cat => {
        const catApps = data.filter(app => app.Category === cat);
        const dataPoints = catApps.map(app => {
            const valLog = Math.log10(app.Installs);
            const zScaled = 10 + ((valLog - 5) / (8 - 5)) * 25;

            return {
                x: app.SizeMB,
                y: app.Rating,
                z: zScaled, 
                rawInstalls: app.Installs,
                app: app.App,
                category: app.Category,
                translatedCategory: dict[app.Category] || app.Category,
                reviews: app.Reviews,
                subjectivity: app.AvgSubjectivity
            };
        });

        return {
            name: dict[cat] || cat,
            data: dataPoints
        };
    });

    const colors = categoriesInFiltered.map(cat => CATEGORY_COLORS[cat] || '#00d2ff');

    const xAxisTitle = currentLanguage === 'hi' ? 'ऐप का आकार (MB)' : currentLanguage === 'de' ? 'App-Größe (MB)' : 'App Size (MB)';
    const yAxisTitle = currentLanguage === 'hi' ? 'औसत रेटिंग' : currentLanguage === 'de' ? 'Avg. Bewertung' : 'Average Rating';

    const ratingLbl = currentLanguage === 'hi' ? 'रेटिंग' : currentLanguage === 'de' ? 'Bewertung' : 'Rating';
    const sizeLbl = currentLanguage === 'hi' ? 'आकार' : currentLanguage === 'de' ? 'Größe' : 'Size';
    const installsLbl = currentLanguage === 'hi' ? 'इंस्टॉलेशन' : currentLanguage === 'de' ? 'Installationen' : 'Installs';
    const reviewsLbl = currentLanguage === 'hi' ? 'समीक्षाएं' : currentLanguage === 'de' ? 'Bewertungen' : 'Reviews';
    const subjLbl = currentLanguage === 'hi' ? 'औसत विषयपरकता' : currentLanguage === 'de' ? 'Avg. Subjektivität' : 'Avg Subjectivity';

    const options = {
        series: series,
        chart: {
            type: 'bubble',
            height: 420,
            background: 'transparent',
            foreColor: '#94a3b8',
            toolbar: {
                show: true,
                tools: {
                    download: true,
                    selection: false,
                    zoom: true,
                    zoomin: true,
                    zoomout: true,
                    pan: false,
                    reset: true
                }
            },
            animations: {
                enabled: true,
                easing: 'easeinout',
                speed: 800,
                animateGradually: {
                    enabled: true,
                    delay: 150
                },
                dynamicAnimation: {
                    enabled: true,
                    speed: 350
                }
            }
        },
        colors: colors,
        dataLabels: {
            enabled: false
        },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'dark',
                type: 'radial',
                shadeIntensity: 0.5,
                inverseColors: false,
                opacityFrom: 0.8,
                opacityTo: 0.4,
                stops: [0, 100]
            }
        },
        theme: {
            mode: 'dark'
        },
        grid: {
            borderColor: 'rgba(255, 255, 255, 0.05)',
            xaxis: {
                lines: {
                    show: true
                }
            },
            yaxis: {
                lines: {
                    show: true
                }
            }
        },
        xaxis: {
            tickAmount: 10,
            min: 0,
            max: 100,
            type: 'numeric',
            title: {
                text: xAxisTitle,
                style: {
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#f8fafc'
                }
            },
            labels: {
                formatter: function (val) {
                    return parseFloat(val).toFixed(0) + ' MB';
                }
            }
        },
        yaxis: {
            min: 3.5,
            max: 5.0,
            tickAmount: 5,
            title: {
                text: yAxisTitle,
                style: {
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#f8fafc'
                }
            },
            labels: {
                formatter: function (val) {
                    return parseFloat(val).toFixed(1) + ' ⭐';
                }
            }
        },
        tooltip: {
            theme: 'dark',
            custom: function({ series, seriesIndex, dataPointIndex, w }) {
                const dataObj = w.config.series[seriesIndex].data[dataPointIndex];

                return `
                    <div class="custom-tooltip-wrapper">
                        <div class="tooltip-title-row">
                            <span class="tooltip-app-name">${dataObj.app}</span>
                            <span class="tooltip-app-badge ${dataObj.category.toLowerCase() === 'game' ? 'game' : ''}">${dataObj.translatedCategory}</span>
                        </div>
                        <div class="tooltip-detail-grid">
                            <div class="detail-item"><span class="lbl">${ratingLbl}:</span> <span class="val rating">${dataObj.y.toFixed(1)} ⭐</span></div>
                            <div class="detail-item"><span class="lbl">${sizeLbl}:</span> <span class="val">${dataObj.x} MB</span></div>
                            <div class="detail-item"><span class="lbl">${installsLbl}:</span> <span class="val">${dataObj.rawInstalls.toLocaleString()}+</span></div>
                            <div class="detail-item"><span class="lbl">${reviewsLbl}:</span> <span class="val">${dataObj.reviews.toLocaleString()}</span></div>
                            <div class="detail-item" style="grid-column: span 2;"><span class="lbl">${subjLbl}:</span> <span class="val">${dataObj.subjectivity.toFixed(4)}</span></div>
                        </div>
                    </div>
                `;
            }
        },
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'center',
            fontSize: '12px',
            fontFamily: 'Outfit',
            markers: {
                width: 10,
                height: 10,
                radius: 12
            },
            itemMargin: {
                horizontal: 10,
                vertical: 5
            }
        }
    };

    if (chartInstance) {
        chartInstance.updateOptions(options);
    } else {
        chartDiv.innerHTML = "";
        chartInstance = new ApexCharts(chartDiv, options);
        chartInstance.render();
    }
}

function formatNumber(num) {
    return num.toLocaleString();
}

function formatCompact(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K';
    }
    return num;
}

function initMapControls() {
    rebuildMapOptions();

    const mapSelect = document.getElementById("map-category-select");
    if (mapSelect) {
        mapSelect.addEventListener("change", (e) => {
            currentMapCategory = e.target.value;
            updateMap();
        });
    }

    updateMap();
}

function rebuildMapOptions() {
    const mapSelect = document.getElementById("map-category-select");
    if (!mapSelect || !window.MAP_DATA) return;

    const previousSelection = mapSelect.value || currentMapCategory;
    mapSelect.innerHTML = "";

    window.MAP_DATA.forEach((item, index) => {
        const option = document.createElement("option");
        option.value = item.Category;

        const dict = TRANSLATIONS[currentLanguage] || {};
        const translatedCat = dict[item.Category] || item.Category;

        const isHighlight = item.TotalInstalls > 1000000;
        const highlightText = isHighlight ? 
            (currentLanguage === 'hi' ? " 🌟 (>1M इंस्टॉलेशन)" : 
             currentLanguage === 'de' ? " 🌟 (>1M Install.)" : 
             " 🌟 (>1M Installs)") : "";

        option.textContent = `${translatedCat}${highlightText}`;
        if (item.Category === previousSelection || (!previousSelection && index === 0)) {
            option.selected = true;
            currentMapCategory = item.Category;
        }
        mapSelect.appendChild(option);
    });
}

function updateMap() {
    if (!window.MAP_DATA || !currentMapCategory) return;

    const catData = window.MAP_DATA.find(item => item.Category === currentMapCategory);
    if (!catData) return;

    const dict = TRANSLATIONS[currentLanguage] || {};
    const translatedCat = dict[catData.Category] || catData.Category;

    const installsLbl = currentLanguage === 'hi' ? 'इंस्टॉलेशन' : currentLanguage === 'de' ? 'Installationen' : 'Installs';

    const locations = catData.CountryData.map(c => c.CountryCode);
    const zValues = catData.CountryData.map(c => c.Installs);
    const textValues = catData.CountryData.map(c => `${c.CountryName}<br>${installsLbl}: ${c.Installs.toLocaleString()}`);

    const mapData = [{
        type: 'choropleth',
        locations: locations,
        z: zValues,
        text: textValues,
        hoverinfo: 'text',
        colorscale: [
            [0, 'rgba(139, 92, 246, 0.2)'],
            [0.5, 'rgba(139, 92, 246, 0.6)'],
            [1.0, 'rgba(236, 72, 153, 0.9)'] 
        ],
        autocolorscale: false,
        reversescale: false,
        marker: {
            line: {
                color: 'rgba(255,255,255,0.1)',
                width: 0.5
            }
        },
        colorbar: {
            autotick: true,
            tickformat: '.2s',
            title: {
                text: installsLbl,
                font: {
                    color: '#94a3b8',
                    family: 'Outfit'
                }
            },
            tickfont: {
                color: '#94a3b8',
                family: 'Outfit'
            }
        }
    }];

    const mapTitleText = currentLanguage === 'hi' ? `${translatedCat} वैश्विक वितरण` :
                         currentLanguage === 'de' ? `${translatedCat} Globale Verteilung` :
                         `${translatedCat} Global Distribution`;

    const layout = {
        title: {
            text: mapTitleText,
            font: {
                color: '#f8fafc',
                family: 'Outfit',
                size: 16
            }
        },
        geo: {
            showframe: false,
            showcoastlines: true,
            coastlinecolor: 'rgba(255,255,255,0.1)',
            projection: {
                type: 'mercator'
            },
            bgcolor: 'rgba(0,0,0,0)',
            lakecolor: 'rgba(15, 23, 42, 0.8)',
            showocean: true,
            oceancolor: 'rgba(9, 13, 22, 0.6)',
            showland: true,
            landcolor: 'rgba(30, 41, 59, 0.8)'
        },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        margin: {
            l: 0,
            r: 0,
            t: 40,
            b: 0
        }
    };

    Plotly.newPlot('choropleth-map-canvas', mapData, layout, { showLink: false, displayModeBar: false, responsive: true });
}

function updateMapCountdown(hours, minutes, seconds) {
    const currentSecs = hours * 3600 + minutes * 60 + seconds;
    const targetSecs = 18 * 3600; 

    let diffSecs = 0;

    if (currentSecs < targetSecs) {
        diffSecs = targetSecs - currentSecs;
    } else {
        diffSecs = (24 * 3600 - currentSecs) + targetSecs;
    }

    const h = Math.floor(diffSecs / 3600);
    const m = Math.floor((diffSecs % 3600) / 60);
    const s = diffSecs % 60;

    const pad = (num) => String(num).padStart(2, '0');
    const timerElem = document.getElementById("map-countdown-timer");
    if (timerElem) {
        timerElem.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
}

function applyLanguage() {
    const dict = TRANSLATIONS[currentLanguage];
    if (!dict) return;

    const i18nKeys = [
        'clock-label', 'bypass-label', 'kpi-game', 'kpi-other', 'kpi-rating', 'kpi-installs',
        'sidebar-title', 'filter-rating', 'filter-reviews', 'filter-size', 'filter-categories',
        'chart-title', 'chart-subtitle', 'map-title', 'map-subtitle', 'map-select-label',
        'table-title', 'th-app', 'th-category', 'th-rating', 'th-size', 'th-reviews',
        'th-installs', 'th-subjectivity', 'timeline-title', 'timeline-subtitle', 'timeline-select-label',
        'timeline-th-month', 'timeline-th-installs', 'timeline-th-growth',
        'timeline-lock-title', 'timeline-lock-msg', 'timeline-lock-note',
        'stacked-title', 'stacked-subtitle', 'stacked-lock-title', 'stacked-lock-msg', 'stacked-lock-note',
        'bar-title', 'bar-subtitle', 'bar-lock-title', 'bar-lock-msg', 'bar-lock-note',
        'dual-title', 'dual-subtitle', 'dual-lock-title', 'dual-lock-msg', 'dual-lock-note'
    ];

    i18nKeys.forEach(key => {
        const elem = document.getElementById(`i18n-${key}`);
        if (elem && dict[key]) {
            elem.textContent = dict[key];
        }
    });

    rebuildSidebarCheckboxes();
    updateDashboard();
    rebuildMapOptions();
    rebuildTimelineOptions();
    updateTimelineChart();
    updateStackedChart();
    updateBarChart();
    updateDualAxisChart();
    tickTime();
}

function updateTimelineCountdown(hours, minutes, seconds) {
    const currentSecs = hours * 3600 + minutes * 60 + seconds;
    const targetSecs = 18 * 3600; 

    let diffSecs = 0;

    if (currentSecs < targetSecs) {
        diffSecs = targetSecs - currentSecs;
    } else {
        diffSecs = (24 * 3600 - currentSecs) + targetSecs;
    }

    const h = Math.floor(diffSecs / 3600);
    const m = Math.floor((diffSecs % 3600) / 60);
    const s = diffSecs % 60;

    const pad = (num) => String(num).padStart(2, '0');
    const timerElem = document.getElementById("timeline-countdown-timer");
    if (timerElem) {
        timerElem.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
}

function initTimelineControls() {
    rebuildTimelineOptions();

    const selectElem = document.getElementById("timeline-category-select");
    if (selectElem) {
        selectElem.addEventListener("change", (e) => {
            currentTimelineCategory = e.target.value;
            updateTimelineChart();
        });
    }

    updateTimelineChart();
}

function rebuildTimelineOptions() {
    const selectElem = document.getElementById("timeline-category-select");
    if (!selectElem || !window.TIMELINE_DATA) return;

    const previousSelection = selectElem.value || currentTimelineCategory;
    selectElem.innerHTML = "";

    const cats = [...new Set(window.TIMELINE_DATA.map(item => item.category))].sort();

    cats.forEach((cat, index) => {
        const option = document.createElement("option");
        option.value = cat;

        let displayLabel = cat;
        const dict = TRANSLATIONS[currentLanguage] || {};
        const translated = dict[cat] || cat;

        if (cat === 'BEAUTY' && currentLanguage === 'hi') {
            displayLabel = `सौंदर्य (Beauty)`;
        } else if (cat === 'BUSINESS' && currentLanguage === 'ta') {
            displayLabel = `வணிகம் (Business)`;
        } else if (cat === 'DATING' && currentLanguage === 'de') {
            displayLabel = `Partnersuche (Dating)`;
        } else {
            displayLabel = translated;
        }

        option.textContent = displayLabel;
        option.style.backgroundColor = "#0b0f19";
        option.style.color = "#f8fafc";

        if (cat === previousSelection || (!previousSelection && index === 0)) {
            option.selected = true;
            currentTimelineCategory = cat;
        }
        selectElem.appendChild(option);
    });
}

function updateTimelineChart() {
    const container = document.getElementById("timeline-chart-canvas");
    if (!container || !window.TIMELINE_DATA || !currentTimelineCategory) return;

    const catRecords = window.TIMELINE_DATA.filter(item => item.category === currentTimelineCategory);
    catRecords.sort((a, b) => a.month.localeCompare(b.month));

    const xCategories = catRecords.map(r => r.month);
    const yData = catRecords.map(r => r.installs);

    const annotationsX = [];
    for (let i = 1; i < catRecords.length; i++) {
        const current = catRecords[i];
        const prev = catRecords[i - 1];
        if (current.growthMoM > 20) {
            annotationsX.push({
                x: prev.month,
                x2: current.month,
                fillColor: '#10b981',
                opacity: 0.2,
                label: {
                    borderColor: '#10b981',
                    style: {
                        color: '#0f172a',
                        background: '#10b981',
                        fontWeight: 600,
                        fontSize: '10px',
                        fontFamily: 'Outfit'
                    },
                    text: currentLanguage === 'hi' ? `MoM विकास > 20% (${current.growthMoM}%)` :
                          currentLanguage === 'de' ? `MoM Wachstum > 20% (${current.growthMoM}%)` :
                          currentLanguage === 'ta' ? `MoM வளர்ச்சி > 20% (${current.growthMoM}%)` :
                          `Growth +${current.growthMoM}%`
                }
            });
        }
    }

    const color = CATEGORY_COLORS[currentTimelineCategory] || '#8b5cf6';

    const dict = TRANSLATIONS[currentLanguage] || {};
    const translatedCat = dict[currentTimelineCategory] || currentTimelineCategory;

    let seriesName = translatedCat;
    if (currentTimelineCategory === 'BEAUTY' && currentLanguage === 'hi') {
        seriesName = `सौंदर्य (Beauty)`;
    } else if (currentTimelineCategory === 'BUSINESS' && currentLanguage === 'ta') {
        seriesName = `வணிகம் (Business)`;
    } else if (currentTimelineCategory === 'DATING' && currentLanguage === 'de') {
        seriesName = `Partnersuche (Dating)`;
    }

    const installsLbl = currentLanguage === 'hi' ? 'इंस्टॉलेशन' : 
                         currentLanguage === 'de' ? 'Installationen' : 
                         currentLanguage === 'ta' ? 'பதிவிறக்கங்கள்' : 
                         'Installs';

    const options = {
        series: [{
            name: seriesName,
            data: yData
        }],
        chart: {
            type: 'area',
            height: 380,
            background: 'transparent',
            foreColor: '#94a3b8',
            toolbar: {
                show: false
            },
            zoom: {
                enabled: false
            }
        },
        colors: [color],
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth',
            width: 3
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.45,
                opacityTo: 0.05,
                stops: [0, 90, 100]
            }
        },
        xaxis: {
            categories: xCategories,
            tickAmount: 8, 
            labels: {
                hideOverlappingLabels: true,
                style: {
                    colors: '#94a3b8',
                    fontFamily: 'Outfit',
                    fontSize: '11px'
                }
            },
            axisBorder: {
                color: '#1e293b'
            },
            axisTicks: {
                color: '#1e293b'
            }
        },
        yaxis: {
            labels: {
                formatter: function (value) {
                    return formatCompact(value);
                },
                style: {
                    colors: '#94a3b8',
                    fontFamily: 'Outfit',
                    fontSize: '11px'
                }
            },
            title: {
                text: installsLbl,
                style: {
                    color: '#94a3b8',
                    fontSize: '12px',
                    fontFamily: 'Outfit',
                    fontWeight: 500
                }
            }
        },
        grid: {
            borderColor: '#1e293b',
            strokeDashArray: 4,
            xaxis: {
                lines: {
                    show: true
                }
            }
        },
        tooltip: {
            theme: 'dark',
            x: {
                show: true
            },
            y: {
                formatter: function (val) {
                    return val.toLocaleString() + ' ' + installsLbl;
                }
            }
        },
        annotations: {
            xaxis: annotationsX
        }
    };

    if (timelineChartInstance) {
        timelineChartInstance.destroy();
    }

    timelineChartInstance = new ApexCharts(container, options);
    timelineChartInstance.render();

    const tableBody = document.getElementById("timeline-table-body");
    if (tableBody) {
        tableBody.innerHTML = "";

        const tableRecords = [...catRecords].sort((a, b) => b.month.localeCompare(a.month));

        tableRecords.forEach(r => {
            const tr = document.createElement("tr");

            if (r.growthMoM > 20) {
                tr.className = "timeline-row-growth-highlight";
            }

            const tdMonth = document.createElement("td");
            tdMonth.textContent = r.month;
            tr.appendChild(tdMonth);

            const tdInstalls = document.createElement("td");
            tdInstalls.textContent = r.installs.toLocaleString();
            tr.appendChild(tdInstalls);

            const tdGrowth = document.createElement("td");
            if (r.growthMoM === 0) {
                tdGrowth.textContent = "0.00%";
                tdGrowth.style.color = "var(--text-muted)";
            } else {
                const prefix = r.growthMoM > 0 ? "+" : "";
                tdGrowth.textContent = `${prefix}${r.growthMoM}%`;

                if (r.growthMoM > 20) {
                    tdGrowth.style.color = "#10b981";
                    tdGrowth.style.fontWeight = "bold";
                } else if (r.growthMoM < 0) {
                    tdGrowth.style.color = "#ef5350";
                } else {
                    tdGrowth.style.color = "var(--text-secondary)";
                }
            }
            tr.appendChild(tdGrowth);

            tableBody.appendChild(tr);
        });
    }
}

function initStackedChart() {
    updateStackedChart();
}

function updateStackedChart() {
    const container = document.getElementById("stacked-chart-canvas");
    if (!container || !window.STACKED_DATA) return;

    const categories = [...new Set(window.STACKED_DATA.map(item => item.category))].sort();
    const allMonths = [...new Set(window.STACKED_DATA.map(item => item.month))].sort();

    const localCatTranslations = {
        'en': {
            'PARENTING': 'Parenting',
            'PERSONALIZATION': 'Personalization',
            'TOOLS': 'Tools'
        },
        'hi': {
            'PARENTING': 'परवरिश',
            'PERSONALIZATION': 'निजीकरण',
            'TOOLS': 'उपकरण'
        },
        'ta': {
            'PARENTING': 'பெற்றோர் முறை',
            'PERSONALIZATION': 'தனிப்பயனாக்கம்',
            'TOOLS': 'கருவிகள்'
        },
        'de': {
            'PARENTING': 'Elternschaft',
            'PERSONALIZATION': 'Personalisierung',
            'TOOLS': 'Werkzeuge'
        }
    };

    const series = categories.map(cat => {
        const catRecords = window.STACKED_DATA.filter(item => item.category === cat);
        catRecords.sort((a, b) => a.month.localeCompare(b.month));

        let seriesName = cat;
        if (cat === 'TRAVEL_AND_LOCAL') {
            seriesName = 'Voyage et infos locales'; 
        } else if (cat === 'PRODUCTIVITY') {
            seriesName = 'Productividad'; 
        } else if (cat === 'PHOTOGRAPHY') {
            seriesName = '写真'; 
        } else {
            const langDict = localCatTranslations[currentLanguage] || localCatTranslations['en'];
            seriesName = langDict[cat] || cat;
        }

        return {
            name: seriesName,
            data: catRecords.map(r => r.installs)
        };
    });

    const annotationsX = [];
    allMonths.forEach(m => {
        const monthRecords = window.STACKED_DATA.filter(item => item.month === m);
        const hasHighGrowth = monthRecords.some(r => r.growthMoM > 25.0);
        if (hasHighGrowth) {
            const idx = allMonths.indexOf(m);
            if (idx >= 0) {
                const prevM = idx > 0 ? allMonths[idx - 1] : m;
                annotationsX.push({
                    x: prevM,
                    x2: m,
                    fillColor: '#fbbf24', 
                    opacity: 0.35,       
                    label: {
                        borderColor: '#fbbf24',
                        style: {
                            color: '#0f172a',
                            background: '#fbbf24',
                            fontWeight: 700,
                            fontSize: '9px',
                            fontFamily: 'Outfit'
                        },
                        text: currentLanguage === 'hi' ? '>25% MoM विकास' : 
                              currentLanguage === 'de' ? '>25% MoM Wachstum' : 
                              currentLanguage === 'ta' ? '>25% MoM வளர்ச்சி' : 
                              '>25% MoM Growth'
                    }
                });
            }
        }
    });

    const installsLbl = currentLanguage === 'hi' ? 'संचयी इंस्टॉलेशन' : 
                         currentLanguage === 'de' ? 'Kumulative Installationen' : 
                         currentLanguage === 'ta' ? 'கூட்டு பதிவிறக்கங்கள்' : 
                         'Cumulative Installs';

    const options = {
        series: series,
        chart: {
            type: 'area',
            height: 380,
            stacked: true,
            background: 'transparent',
            foreColor: '#94a3b8',
            toolbar: {
                show: false
            },
            zoom: {
                enabled: false
            }
        },
        colors: ['#a855f7', '#06b6d4', '#10b981', '#fbbf24', '#f43f5e', '#3b82f6'],
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth',
            width: 2
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.65,
                opacityTo: 0.1,
                stops: [0, 90, 100]
            }
        },
        xaxis: {
            categories: allMonths,
            tickAmount: 8,
            labels: {
                hideOverlappingLabels: true,
                style: {
                    colors: '#94a3b8',
                    fontFamily: 'Outfit',
                    fontSize: '11px'
                }
            },
            axisBorder: {
                color: '#1e293b'
            },
            axisTicks: {
                color: '#1e293b'
            }
        },
        yaxis: {
            labels: {
                formatter: function (value) {
                    return formatCompact(value);
                },
                style: {
                    colors: '#94a3b8',
                    fontFamily: 'Outfit',
                    fontSize: '11px'
                }
            },
            title: {
                text: installsLbl,
                style: {
                    color: '#94a3b8',
                    fontSize: '12px',
                    fontFamily: 'Outfit',
                    fontWeight: 500
                }
            }
        },
        grid: {
            borderColor: '#1e293b',
            strokeDashArray: 4,
            xaxis: {
                lines: {
                    show: true
                }
            }
        },
        tooltip: {
            theme: 'dark',
            x: {
                show: true
            },
            y: {
                formatter: function (val) {
                    return val.toLocaleString() + ' ' + (currentLanguage === 'hi' ? 'इंस्टॉलेशन' : currentLanguage === 'de' ? 'Installationen' : currentLanguage === 'ta' ? 'பதிவிறக்கங்கள்' : 'Installs');
                }
            }
        },
        annotations: {
            xaxis: annotationsX
        },
        legend: {
            show: true,
            position: 'bottom',
            horizontalAlign: 'center',
            fontSize: '12px',
            fontFamily: 'Outfit',
            itemMargin: {
                horizontal: 10,
                vertical: 5
            }
        }
    };

    if (stackedChartInstance) {
        stackedChartInstance.destroy();
    }

    stackedChartInstance = new ApexCharts(container, options);
    stackedChartInstance.render();
}

function initBarChart() {
    updateBarChart();
}

function updateBarChart() {
    const container = document.getElementById("bar-chart-canvas");
    if (!container || !window.BAR_CHART_DATA) return;

    const categories = window.BAR_CHART_DATA.map(d => {
        const dict = TRANSLATIONS[currentLanguage] || {};
        return dict[d.Category] || d.Category;
    });

    const ratingData = window.BAR_CHART_DATA.map(d => d.AvgRating);
    const reviewsData = window.BAR_CHART_DATA.map(d => d.TotalReviews);

    const ratingTitle = currentLanguage === 'hi' ? 'औसत रेटिंग' : currentLanguage === 'de' ? 'Avg. Bewertung' : currentLanguage === 'ta' ? 'சராசரி மதிப்பீடு' : 'Average Rating';
    const reviewsTitle = currentLanguage === 'hi' ? 'कुल समीक्षाएं' : currentLanguage === 'de' ? 'Gesamtbewertungen' : currentLanguage === 'ta' ? 'மொத்த விமர்சனங்கள்' : 'Total Reviews';

    const options = {
        series: [
            {
                name: ratingTitle,
                type: 'column',
                data: ratingData
            },
            {
                name: reviewsTitle,
                type: 'column',
                data: reviewsData
            }
        ],
        chart: {
            type: 'bar',
            height: 380,
            background: 'transparent',
            foreColor: '#94a3b8',
            toolbar: {
                show: false
            }
        },
        colors: ['#fbbf24', '#06b6d4'], 
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '55%',
                endingShape: 'rounded'
            }
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            show: true,
            width: 2,
            colors: ['transparent']
        },
        xaxis: {
            categories: categories,
            labels: {
                style: {
                    colors: '#94a3b8',
                    fontFamily: 'Outfit',
                    fontSize: '11px'
                }
            },
            axisBorder: {
                color: '#1e293b'
            }
        },
        yaxis: [
            {
                title: {
                    text: ratingTitle,
                    style: {
                        color: '#fbbf24',
                        fontFamily: 'Outfit',
                        fontSize: '12px',
                        fontWeight: 500
                    }
                },
                min: 0,
                max: 5,
                labels: {
                    formatter: function (val) {
                        return val.toFixed(1) + ' ⭐';
                    },
                    style: {
                        colors: '#94a3b8',
                        fontFamily: 'Outfit'
                    }
                }
            },
            {
                opposite: true,
                title: {
                    text: reviewsTitle,
                    style: {
                        color: '#06b6d4',
                        fontFamily: 'Outfit',
                        fontSize: '12px',
                        fontWeight: 500
                    }
                },
                labels: {
                    formatter: function (val) {
                        return formatCompact(val);
                    },
                    style: {
                        colors: '#94a3b8',
                        fontFamily: 'Outfit'
                    }
                }
            }
        ],
        grid: {
            borderColor: '#1e293b',
            strokeDashArray: 4
        },
        tooltip: {
            theme: 'dark',
            shared: true,
            intersect: false
        },
        legend: {
            position: 'bottom',
            fontFamily: 'Outfit'
        }
    };

    if (barChartInstance) {
        barChartInstance.destroy();
    }

    barChartInstance = new ApexCharts(container, options);
    barChartInstance.render();
}

function initDualAxisChart() {
    updateDualAxisChart();
}

function updateDualAxisChart() {
    const container = document.getElementById("dual-axis-canvas");
    if (!container || !window.DUAL_AXIS_DATA) return;

    const xLabels = [];
    const installsData = [];
    const revenueData = [];

    window.DUAL_AXIS_DATA.forEach(d => {
        const dict = TRANSLATIONS[currentLanguage] || {};
        const catName = dict[d.category] || d.category;

        const freeLbl = currentLanguage === 'hi' ? 'मुफ़्त' : currentLanguage === 'de' ? 'Kostenlos' : currentLanguage === 'ta' ? 'இலவசம்' : 'Free';
        const paidLbl = currentLanguage === 'hi' ? 'सशुल्क' : currentLanguage === 'de' ? 'Kostenpflichtig' : currentLanguage === 'ta' ? 'கட்டணம்' : 'Paid';

        xLabels.push(`${catName} (${freeLbl})`);
        xLabels.push(`${catName} (${paidLbl})`);

        installsData.push(d.free.avgInstalls);
        installsData.push(d.paid.avgInstalls);

        revenueData.push(d.free.avgRevenue);
        revenueData.push(d.paid.avgRevenue);
    });

    const installsTitle = currentLanguage === 'hi' ? 'औसत इंस्टॉलेशन' : currentLanguage === 'de' ? 'Avg. Installationen' : currentLanguage === 'ta' ? 'சராசரி பதிவிறக்கங்கள்' : 'Average Installs';
    const revenueTitle = currentLanguage === 'hi' ? 'औसत राजस्व ($)' : currentLanguage === 'de' ? 'Avg. Umsatz ($)' : currentLanguage === 'ta' ? 'சராசரி வருவாய் ($)' : 'Average Revenue ($)';

    const options = {
        series: [
            {
                name: installsTitle,
                type: 'column',
                data: installsData
            },
            {
                name: revenueTitle,
                type: 'line',
                data: revenueData
            }
        ],
        chart: {
            height: 380,
            type: 'line',
            background: 'transparent',
            foreColor: '#94a3b8',
            toolbar: {
                show: false
            }
        },
        stroke: {
            width: [0, 4],
            curve: 'smooth'
        },
        colors: ['#a855f7', '#f43f5e'], 
        dataLabels: {
            enabled: false
        },
        xaxis: {
            categories: xLabels,
            labels: {
                style: {
                    colors: '#94a3b8',
                    fontFamily: 'Outfit',
                    fontSize: '10px'
                }
            },
            axisBorder: {
                color: '#1e293b'
            }
        },
        yaxis: [
            {
                title: {
                    text: installsTitle,
                    style: {
                        color: '#a855f7',
                        fontFamily: 'Outfit',
                        fontSize: '12px',
                        fontWeight: 500
                    }
                },
                labels: {
                    formatter: function (val) {
                        return formatCompact(val);
                    },
                    style: {
                        colors: '#94a3b8',
                        fontFamily: 'Outfit'
                    }
                }
            },
            {
                opposite: true,
                title: {
                    text: revenueTitle,
                    style: {
                        color: '#f43f5e',
                        fontFamily: 'Outfit',
                        fontSize: '12px',
                        fontWeight: 500
                    }
                },
                labels: {
                    formatter: function (val) {
                        return '$' + formatCompact(val);
                    },
                    style: {
                        colors: '#94a3b8',
                        fontFamily: 'Outfit'
                    }
                }
            }
        ],
        grid: {
            borderColor: '#1e293b',
            strokeDashArray: 4
        },
        tooltip: {
            theme: 'dark',
            shared: true,
            intersect: false
        },
        legend: {
            position: 'bottom',
            fontFamily: 'Outfit'
        }
    };

    if (dualAxisChartInstance) {
        dualAxisChartInstance.destroy();
    }

    dualAxisChartInstance = new ApexCharts(container, options);
    dualAxisChartInstance.render();
}
