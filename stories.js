const escapeStoryHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

window.storyData = [
  {
    "number": 1,
    "date": "25.10.21",
    "title": "ചാരു",
    "image": "assets/stories/story_1.jpg",
    "excerpt": "കുമാരൻ മാഷും ഗീത ടീച്ചറും മാതൃകാ ദമ്പതികൾ ആയിരുന്നു. ശാന്തമായ ഒരു ജലാശയം പോലെ അവരുടെ ജീവിതം അങ്ങനെ ഒഴുകി കൊണ്ടിരുന്നു. ആ ജലാശയത്തെ ഒന്നു ഓളം വെട്ടിക്കാൻ ഒരു കുഞ്ഞില്ല എന്നുള്ളത് മാത്രമാണ് അവ…"
  },
  {
    "number": 2,
    "date": "25.1.22",
    "title": "വാചാലം",
    "image": "assets/stories/story_2.jpg",
    "excerpt": "രണ്ടു മൂന്നു ദിവസമായി ഗൗരിയുടെ മനസ്സ് എന്തെന്നറിയാതെ ഭാരപ്പെട്ടു കൊണ്ടിരിക്കുവായിരുന്നു. അകാരണമായ ഒരു സങ്കടം മനസ്സിൽ നിറഞ്ഞു നിൽക്കുന്നു. ഓഫീസിലെ ജോലിതിരക്കിനിടയിൽ അവൾ അത് ഓർക്കാറില്ല. പക്ഷെ…"
  },
  {
    "number": 3,
    "date": "27.11.22",
    "title": "നിഴൽ ജീവിതങ്ങൾ",
    "image": "assets/stories/story_3.jpg",
    "excerpt": "നന്ദിത ഹോസ്റ്റൽ മുറിയിലെ കട്ടിലിൽ വരണ്ട ആകാശവും നോക്കി വെറുതെ കിടന്നു. സമയം ഉച്ച കഴിഞ്ഞിട്ടുണ്ടാകും. എല്ലാ ഞായറാഴ്ചയും ഊണ് കഴിഞ്ഞാൽ ഈ കിടപ്പ് അവൾക്ക് ശീലമാണ്. വിശ്രമിക്കാൻ ഉള്ള ഇഷ്ടം കൊണ്ടല്…"
  },
  {
    "number": 4,
    "date": "11.12.22",
    "title": "മഴയിരമ്പം",
    "image": "assets/stories/story_4.jpg",
    "excerpt": "പെട്ടെന്ന് പ്രതീക്ഷിക്കാത്ത സമയത്ത് മഴ വന്നു തിമിർത്തു പെയ്തപ്പോൾ അറിയാതെ മനസ് കുറെ പുറകോട്ടു പോയി. അന്നിതു പോലെ ഒരു ഡിസംബറിൽ പെയ്ത മഴ ഞങ്ങളുടെ വീടിനെ ഒന്നാകെ ഉലച്ചു കളഞ്ഞു. പത്താം ക്ലാസ്സിൽ…"
  },
  {
    "number": 5,
    "date": "04.01.23",
    "title": "ഒരു പെണ്ണുകാണൽ കഥ",
    "image": "assets/stories/story_5.jpg",
    "excerpt": "ഗൗരിക്കു പെണ്ണുകാണലുകൾ മടുത്തു തുടങ്ങിയിരുന്നു…സ്ഥിരം ഒരേ ക്ളീഷേ ആചാരങ്ങൾ. ചെറുക്കൻ വീട്ടുകാരുടെ മുന്നിലേക്ക്‌ ചായയുമായി ചെല്ലുന്നു. വന്നിരിക്കുന്നവർ ലെൻസ്‌ വെച്ചു ഗൗരിയെ അളക്കുന്നു, മുടി കു…"
  },
  {
    "number": 6,
    "date": "22.01.23",
    "title": "റൂം നമ്പർ 24",
    "image": "assets/stories/story_6.jpg",
    "excerpt": "ജീവിതത്തിലെ ഹോസ്റ്റൽ കാലഘട്ടം ജീവിച്ചു തീർത്ത മുറി എന്നതിൽ കൂടുതൽ ജീവിതത്തോട് തന്നെ കൂടുതൽ സ്നേഹം തോന്നി തുടങ്ങിയത് അവിടെ നിന്നായിരുന്നു. രണ്ടു പെൺകുട്ടികൾ, അതിൽ ഒരുവൾ ഹോസ്റ്റൽ ജീവിതത്തിൽ തഴ…"
  },
  {
    "number": 7,
    "date": "17.02.23",
    "title": "മഞ്ഞക്കുപ്പായം",
    "image": "assets/stories/story_7.jpg",
    "excerpt": "അച്ഛൻ പിറന്നാളിന് മേടിച്ചു കൊടുത്ത നല്ല മഞ്ഞ നിറത്തിൽ ഉള്ള പുത്തൻ മിഡിയും ടോപ്പും ഇട്ടാണ് ലക്ഷ്മി അന്ന് സ്കൂളിൽ പോയത്. കാര്യം പത്താം ക്ലാസ്സിൽ ആയെങ്കിലും അച്ഛന് അവൾ ഇപ്പോഴും കൊച്ചു കുട്ടി ആണ…"
  },
  {
    "number": 8,
    "date": "26.03.23",
    "title": "ആ നനഞ്ഞ കുഞ്ഞു കൈകൾ",
    "image": "assets/stories/story_8.jpg",
    "excerpt": "ദിവ്യ ഇന്നും ഓഫീസിൽ നിന്നും ഇറങ്ങാൻ താമസിച്ചു. ഇനി ഗൗരിമോളുടെ പിണങ്ങിയ മുഖം കാണണല്ലോന്ന് ഓർത്തപ്പോൾ അവൾക്കു സങ്കടം വന്നു. നേരത്തെ ഓർഡർ ചെയ്ത കേക്ക് എത്തിയിട്ടുണ്ടാകും. അതിന്റെ മുന്നിൽ തന്നെയ…"
  },
  {
    "number": 9,
    "date": "08.04.23",
    "title": "ഗൂർഖ",
    "image": "assets/stories/story_9.jpg",
    "excerpt": "രാവിലത്തെ തിരക്കിനിടയിൽ ആണ് കോളിങ് ബെൽ കേട്ടത്.. ഈ സമയമില്ലാ സമയത്ത് ആരാണോ എന്തോ എന്ന അനിഷ്ടത്തോടെ തുറന്നപ്പോൾ ദാ മുന്നിൽ നിൽക്കുന്നു നമസ്തേ മേയിം സാബ് എന്നും പറഞ്ഞു ഗൂർഖ. മാസത്തിലെ ഏതെങ്കില…"
  },
  {
    "number": 10,
    "date": "23.04.23",
    "title": "വേനലവധിയും പുസ്തകങ്ങളും പിന്നെ ഞാനും",
    "image": "assets/stories/story_10.jpg",
    "excerpt": "എപ്പോഴാണ് പുസ്‌തകങ്ങളെ സ്നേഹിച്ചു തുടങ്ങിയത് എന്നാലോചിക്കുമ്പോൾ ആദ്യം ഓർമ വരിക മധ്യവേനലവധിക്ക് സ്കൂൾ അടയ്ക്കുന്ന ദിവസം ഒരു ബിഗ് ഷോപ്പർ നിറയെ പുസ്‌തകങ്ങളുമായി വരുന്ന അച്ഛയെ ആണ്. ആ രണ്ടു മാസം…"
  },
  {
    "number": 11,
    "date": "12.05.23",
    "title": "ദേശാടനക്കിളികൾ",
    "image": "assets/stories/story_11.jpg",
    "excerpt": "എന്റെ കുട്ടിക്കാലത്ത് നാട്ടിൽ വർഷത്തിൽ ഒരിക്കൽ ദേശാടനക്കിളികൾ വരുമായിരുന്നു. എവിടുന്നാണ് വരുന്നേ എന്നൊന്നും എനിക്കറിയില്ല. കുറെ ദിവസങ്ങൾ കിളികൾ ഞങ്ങളുടെ നാട്ടിൽ കാണും. വൈദ്യുതി കമ്പികളിൽ എല്…"
  },
  {
    "number": 12,
    "date": "17.05.23",
    "title": "പാട്ടും കലയും പിന്നെ ഞാനും",
    "image": "assets/stories/story_12.jpg",
    "excerpt": "പഠനം പോലെ തന്നെ ആസ്വദിക്കുന്ന പരിപാടികൾ ആയിരുന്നു പഠനേതര കാര്യങ്ങളും. അന്നും ഇന്നും ഒരുപോലെ ഇഷ്ടമുള്ള കാര്യങ്ങളാണ് വായനയും സിനിമയും യാത്രകളും. പക്ഷെ ചില കാര്യങ്ങൾ കുട്ടിക്കാലത്തു മാത്രം ഒതുങ…"
  },
  {
    "number": 13,
    "date": "15.07.23",
    "title": "എം ടിയും അച്ഛയും",
    "image": "assets/stories/story_13.jpg",
    "excerpt": "എം. ടിയെ കുറിച്ചുള്ള ഓർമക്കുറിപ്പുകൾ വായിച്ചു കഴിഞ്ഞ ഉടനെ അച്ഛയാണ് മനസ്സിൽ വന്നു നിറഞ്ഞത്. എം. ടിയും അച്ഛയും തമ്മിൽ എന്തു ബന്ധം ആണ്. അച്ഛ ജീവിച്ചിരുന്നപ്പോഴും പലപ്പോഴും എന്റെ മനസ്സിൽ ഞാൻ എം.…"
  },
  {
    "number": 14,
    "date": "21.07.23",
    "title": "ഒരു വീടും കുറെ അന്തേവാസികളും",
    "image": "assets/stories/story_14.jpg",
    "excerpt": "തനിച്ചു ഇരിക്കുമ്പോൾ ഒരുപാടു പേർ പല കഥാപാത്രങ്ങളായി, മനുഷ്യരും ഗന്ധർവ്വനും പൂച്ചയും ഉറുമ്പും, വരെ ആയി നമ്മുടെ ചുറ്റിലും നിൽക്കുന്നതായും ഒരുപാട് പേരുടെ ഇടയിൽ ഇരിക്കുമ്പോഴും ഒറ്റയ്ക്കായത് പോലെ…"
  },
  {
    "number": 15,
    "date": "29.10.23",
    "title": "വിയറ്റ്നാം യാത്രാ ഓർമ്മകൾ",
    "image": "assets/stories/story_15.png",
    "excerpt": "വിയറ്റ്നാമിലോട്ട് ഇത്തവണ യാത്ര പോകാമെന്നു യാദൃശ്ചികമായി തീരുമാനിച്ചതാണേലും അനവധി പോരാട്ടങ്ങളുടെ ചരിത്രമുറങ്ങുന്ന ഈ രാജ്യം എനിക്ക് ഇഷ്ടപ്പെടുമെന്ന് എന്തോ എന്റെ മനസ് അപ്പോഴേ ഉറപ്പിച്ചിരുന്നു.…"
  },
  {
    "number": 16,
    "date": "07.12.23",
    "title": "രുചിയോർമകൾ",
    "image": "assets/stories/story_16.png",
    "excerpt": "എന്റെ ഭക്ഷണഇഷ്ടങ്ങൾ അച്ഛയുമായി അഭേദ്യമായി ബന്ധപ്പെട്ടു കിടക്കുന്നു..കുഞ്ഞുന്നാളിലെ ഭക്ഷണ ഓർമ തുടങ്ങുന്നത് മുവാറ്റുപുഴയിൽ ഉണ്ടായിരുന്ന ഹോട്ടൽ ത്രിവേണിയിൽ നിന്നാണ്... സ്കൂൾ വിട്ടു എന്നെയും കൂട…"
  },
  {
    "number": 17,
    "date": "08.03.25",
    "title": "ജ്യോതിർഗമയ",
    "image": "assets/stories/story_17.jpg",
    "excerpt": "രോഗികളുടെ തിരക്കൊഴിഞ്ഞ നേരത്ത് ആണ് മേശപ്പുറത്തു ഇരിക്കുന്ന കൊറിയർ ശ്രദ്ധയിൽ പെട്ടത്. തുറന്നു നോക്കിയപ്പോൾ പ്രകാശം നിറഞ്ഞ കണ്ണുകളോട് കൂടിയ ഒരു പെൺകുട്ടിയുടെ കവർ ചിത്രം ഉള്ള ഒരു പുസ്തകം ആയിരുന…"
  },
  {
    "number": 18,
    "date": "22.11.25",
    "title": "പ്രൈവറ്റ്",
    "image": "assets/stories/story_18.jpg",
    "excerpt": "വീട്ടിൽ ഇരുന്നു ഒരു സിനിമ മുഴുവൻ ആയി കാണുക എന്നുള്ളത് ഇപ്പോൾ ഒരു അപൂർവ കാര്യം ആയി തീർന്നിരിക്കുന്നു. രണ്ടു മണിക്കൂർ വിലപ്പെട്ട സമയം ആയ കൊണ്ടു അത്രക്കും താല്പര്യം ജനിപ്പിക്കാത്ത ചിത്രങ്ങൾ ഒന്…"
  },
  {
    "number": 19,
    "date": "05.01.26",
    "title": "മച്ചിൻപുറം",
    "image": "assets/stories/story_19.png",
    "excerpt": "ഇന്ന് ഞാൻ വെറുതെ ആഗ്രഹിച്ചു. ഈ വീടിനും ഒരു മച്ചിൻപുറം ഉണ്ടായിരുന്നെങ്കിൽ എന്ന്. അവിടെ കയറി പഴയ കാലത്തേക്ക് മുങ്ങാൻകുഴി ഇട്ടു പോകാമായിരുന്നു. പഴമയുടെ ഗന്ധം ആവോളം ശ്വസിക്കാമായിരുന്നു. ഞാൻ ജനിച…"
  },
  {
    "number": 20,
    "date": "18.01.26",
    "title": "പാറുക്കുട്ടി",
    "image": "assets/stories/story_20.png",
    "excerpt": "എന്റെ പേര് പാറുക്കുട്ടി. ഞാൻ ഒരു മീൻ ആണേ. നിങ്ങൾ വിചാരിക്കും മീനിനും പേരോ എന്ന്. അതെ എനിക്ക് ഒരു പേര് കിട്ടി, ഒരു കുടുംബം കിട്ടി. ഒത്തിരി സന്തോഷം കിട്ടി. സാധാരണ ഒരു മീനിനും കിട്ടാത്ത പലതും എ…"
  },
  {
    "number": 21,
    "date": "06.02.26",
    "title": "ഒരു സമയസഞ്ചാരിയുടെ ഡയറിക്കുറിപ്പുകൾ..",
    "image": "assets/stories/story_21.png",
    "excerpt": "ജനുവരി 1, 2015 ഞാൻ സ്റ്റീഫൻ മാത്യു. ഇന്ന് എന്റെ ജീവിതത്തിലെ സ്വപ്നം യഥാർഥ്യമാകാൻ പോകുന്ന ദിവസം. 10 വർഷമായുള്ള എന്റെ പരിശ്രമം ഇന്ന് ഫലപ്രാപ്തിയിൽ എത്താൻ പോകുന്നു. ഞാൻ നിർമിച്ച ടൈം  മെഷീനിൽ ഇന…"
  },
  {
    "number": 22,
    "date": "09.02.26",
    "title": "ചന്ദനത്തിന്റെ കുളിർമയുള്ള സ്വപ്നം",
    "image": "assets/stories/story_22.png",
    "excerpt": "ചന്ദനത്തിന്റെ കുളിർമ നെറ്റിയിൽ തോന്നിയപ്പോൾ മെല്ലെ കണ്ണ് തുറന്നു... ആരാണ് ഈ വെളുപ്പിന് എന്നെ ചന്ദനം തൊടുവിക്കാൻ.. കൈ അറിയാതെ നെറ്റിയിൽ തൊട്ടു.. ഇല്ല.. ചന്ദനം ഒന്നുമില്ല... സ്വപ്നം ആയിരുന്നോ…"
  },
  {
    "number": 23,
    "date": "24.02.26",
    "title": "മൂന്നു പെൺകുട്ടികളുടെ യാത്ര",
    "image": "assets/stories/story_23.png",
    "excerpt": "ഒരു യാത്ര പോകാൻ കൊതി തോന്നുന്നു. വെറുതെ ശുദ്ധവായു ശ്വസിച്ചു കൂട്ടുകാരുടെ കൂടെ അങ്ങു നടന്നാലും മതി. ഈ കോവിഡ് കാലത്ത് അത് പോലും കിട്ടാക്കനി ആണല്ലോ. യാത്ര എപ്പോഴും മനസ്സിനെ ഉണർത്തുന്ന ഉത്തേജിപ്…"
  },
  {
    "number": 24,
    "date": "21.03.26",
    "title": "ചാണകത്തിന്റെ മണം",
    "image": "assets/stories/story_24.png",
    "excerpt": "ചാണകത്തിന്റെ മണം എനിക്കിഷ്ടമാണ്... കേട്ടിട്ടു ആരും ചിരിക്കണ്ട.. സത്യമാ ഞാൻ പറഞ്ഞേ.. ആ മണം എന്നെ കൂട്ടികൊണ്ടു പോകുന്നത് കൂത്താട്ടുകുളത്തെ അമ്മവീട്ടിലോട്ടാണ്.. വേനലവധി വരാൻ കാത്തിരിക്കുന്നതേ അ…"
  },
  {
    "number": 25,
    "date": "12.04.26",
    "title": "ദൈവത്തിന്റെ പുഞ്ചിരി",
    "image": "assets/stories/story_25.png",
    "excerpt": "ഏഴെട്ടു വർഷങ്ങൾക്കു മുൻപു കൊല്ലത്തു ജോലി ചെയ്തു കൊണ്ടിരുന്ന സമയം ജീവിതത്തിലെ അനേകം സംഘർഷങ്ങളുടെ സമയം കൂടി ആയിരുന്നു. അന്നും അതെല്ലാം അഭിമുഖീകരിക്കാൻ എന്നെ സഹായിച്ചത് കുറേ നല്ല ആളുകളുടെ സാമീപ…"
  },
  {
    "number": 26,
    "date": "27.04.26",
    "title": "അമ്മമ്മയുടെ വീട്",
    "image": "assets/stories/story_26.png",
    "excerpt": "ദിയമോൾ കണ്ണ് തുറന്നു പതുക്കെ എഴുന്നേറ്റു പുറത്തോട്ടു വന്നപ്പോൾ അമ്മമ്മ ചാരുകസേരയിൽ ഇരുന്നു പത്രം വായിക്കുകയായിരുന്നു. എല്ലാ വർഷത്തേയും പോലെ ഇക്കൊല്ലവും രണ്ടു മാസത്തെ അവധിക്കു ദിയയെ അമ്മമ്മയു…"
  },
  {
    "number": 27,
    "date": "08.05.26",
    "title": "ഒരു ടെലിഫോൺ കഥ",
    "image": "assets/stories/story_27.png",
    "excerpt": "അച്ഛയിൽ നിന്നും ഒരുപാട് ജീവിതപാഠങ്ങൾ ഞാൻ പഠിച്ചിട്ടുണ്ട്. പക്ഷേ  ജീവിതത്തിൽ പകർത്തേണ്ട ഒരു കാര്യം ഞാനും അച്ഛയും ഒരുമിച്ച്  പഠിച്ചു എന്നുള്ള  കൗതുകകരമായ കാര്യവും എന്റെ ചെറുപ്പത്തിൽ ഒരു തവണ ഉണ…"
  },
  {
    "number": 28,
    "date": "15.06.26",
    "title": "ഉണ്ണിമായ",
    "image": "assets/stories/story_28.png",
    "excerpt": "ശ്രീലക്ഷ്മിയുടെ അടുത്ത് ഒരു പാവക്കുട്ടിയെ പോലെ ഗൗരി കിടന്നുറങ്ങുന്നു. അവൾ ഈ ഭൂമിയിലോട്ട് വന്നിട്ട് മൂന്നു മാസം ആകുന്നതേ ഉള്ളൂ. ശ്രീലക്ഷ്മിയും നന്ദനും ഒരുപാട് കാത്തിരുന്നു കിട്ടിയ കണ്മണി ആണവൾ…"
  },
  {
    "number": 29,
    "date": "19.06.26",
    "title": "നഷ്ടസൗഹൃദം",
    "image": "assets/stories/story_29.png",
    "excerpt": "നഷ്ടപ്രണയം എന്ന് പറയുന്ന പോലെ നഷ്ടസൗഹൃദവും ഒരിക്കലും ഉണങ്ങാത്ത ഒരു മുറിവാണ്. അങ്ങനെ ഒരു നഷ്ടസൗഹൃദം എനിക്കുമുണ്ട്. നാലാം ക്ലാസ്സ്‌ കഴിഞ്ഞപ്പോൾ അച്ഛ എന്നെ പെൺകുട്ടികൾക്കായുള്ള  നാട്ടിലെ പ്രശസ്…"
  },
  {
    "number": 30,
    "date": "01.07.26",
    "title": "ഒരു ആത്മാവിന്റെ അന്ത്യാഭിലാഷം",
    "image": "assets/stories/story_30.png",
    "excerpt": "രണ്ടായിരത്തിലെ ഒരു ഹർത്താൽ ദിനം. പ്രിയയ്ക്കും കൂട്ടുകാർക്കും ഹോസ്റ്റലിൽ  ബോറടിച്ചു തുടങ്ങിയിരുന്നു. പരീക്ഷ കഴിഞ്ഞു മൂന്നു ദിവസം അവധി കിട്ടിയതാണ്. അപ്രതീക്ഷിതമായി വന്ന ഹർത്താൽ കാരണം ആർക്കും വ…"
  },
  {
    "number": 31,
    "date": "02.08.26",
    "title": "ഒരു ടെലിഫോൺ കഥ",
    "image": "assets/stories/story_31.png",
    "excerpt": "അച്ഛയിൽ നിന്നും ഒരുപാട് ജീവിതപാഠങ്ങൾ ഞാൻ പഠിച്ചിട്ടുണ്ട്. പക്ഷേ  ജീവിതത്തിൽ പകർത്തേണ്ട ഒരു കാര്യം ഞാനും അച്ഛയും ഒരുമിച്ച്  പഠിച്ചു എന്നുള്ള  കൗതുകകരമായ കാര്യവും എന്റെ ചെറുപ്പത്തിൽ ഒരു തവണ ഉണ…"
  },
  {
    "number": 32,
    "date": "22.08.26",
    "title": "കട്ടിൽ",
    "image": "assets/stories/story_32.png",
    "excerpt": "മഞ്ചാടികുരു ഓരോന്നായി കുപ്പിയിൽ ഇട്ടു  സൂക്ഷിക്കുന്ന പോലെയാണ് നമ്മുടെ ഓർമകളും. ഇടയ്ക്ക് കുപ്പിയിൽ നിന്നുമെടുത്തു നോക്കുമ്പോൾ എന്തൊരു സന്തോഷമാണ് ഓരോ ഓർമ്മകൾക്കും. സുഹൃത്ത് അനു സിനുബാലിന്റെ  വ…"
  },
  {
    "number": 33,
    "date": "13.09.26",
    "title": "ബാലാരിഷ്ടതകൾ",
    "image": "assets/stories/story_33.png",
    "excerpt": "ചെറുപ്പകാലത്ത് അസുഖങ്ങൾ വിട്ടു മാറാത്ത കുട്ടി ആയിരുന്നു ഞാൻ. ഓർമയിൽ ആദ്യം വരുന്നത് നാട്ടിൽ സെന്റ്.ജോർജ് ഹോസ്പിറ്റലിൽ ശ്വാസം മുട്ടൽ കാരണം നെബുലൈസ് ചെയ്തു കൊണ്ട് കിടക്കുന്നത് ആണ്. നാട്ടിൽ തന്ന…"
  },
  {
    "number": 34,
    "date": "07.10.26",
    "title": "കത്തിന്റെ ഗന്ധം",
    "image": "assets/stories/story_34.png",
    "excerpt": "ശ്രീദേവി വല്യ താല്പര്യം ഒന്നുമില്ലാതെയാണ് കണ്ണുകൾ തുറന്നത്. ഇപ്പോൾ ഇത്ര ഉത്സാഹത്തിൽ രാവിലെ കണ്ണ് തുറന്നിട്ട്‌ തന്നെ എന്തിനാണ്, ഈ കാണുന്ന രണ്ടു മുറിയിൽ അങ്ങോട്ടും ഇങ്ങോട്ടും നടന്നു സമയം കഴിക്…"
  },
  {
    "number": 35,
    "date": "04.11.26",
    "title": "സിനിമയിലൂടെ മടങ്ങി വന്ന ഓർമ്മകൾ",
    "image": "assets/stories/story_35.png",
    "excerpt": "ജീവിതത്തിന്റെ പല ഘട്ടങ്ങളിലും സിനിമകൾ കടന്നു വന്നിട്ടുണ്ട്. അതുകൊണ്ട് തന്നെ ചില സിനിമകൾ കാണുമ്പോൾ ജീവിതം റിവേഴ്‌സ് അടിച്ചു ആ കാലത്ത് വന്നു നിൽക്കും. അങ്ങനെ ഉള്ള ഒരു സിനിമ ആണ് പാവം പാവം രാജകു…"
  },
  {
    "number": 36,
    "date": "30.11.26",
    "title": "ഗൗരി നന്ദനം",
    "image": "assets/stories/story_36.png",
    "excerpt": "ബാലു രാത്രി ഏറെ വൈകിയും നോവലിന്റെ പണിപ്പുരയിൽ ആണ്. പ്രസാധകർ പുറകെ കൂടിയേക്കുവാണ്. ഇപ്പോഴേ പരസ്യം ചെയ്ത തീയതി കഴിഞ്ഞു, ഇനിയും വൈകിക്കരുത് എന്നാണ് അവരുടെ പക്ഷം. ഒരു വർഷം മുന്നേ ആണ് ആദ്യ നോവൽ പ…"
  },
  {
    "number": 37,
    "date": "17.12.26",
    "title": "ഞങ്ങൾ കണ്ട സ്നേഹം",
    "image": "assets/stories/story_37.png",
    "excerpt": "ഇന്ന് ഹരിയുടെ  മുഖം അത്ര തെളിഞ്ഞിട്ടില്ല. വിദ്യക്കാണേൽ ഇന്ന് വെള്ളിയാഴ്ച്ച വീട്ടിൽ പോകണം. അതിന് നേരത്തെ ഇറങ്ങാൻ ഹരിയുടെ അനുവാദം മേടിക്കുകയും വേണം. ഈ മൂഡിൽ അയാളുടെ അടുത്തോട്ടു ചെല്ലാൻ അവൾക്കു…"
  }
];

const storyList = document.querySelector('#story-list');
if (storyList && window.storyData.length) {
  const latestStories = window.storyData.slice(-2).reverse();
  storyList.innerHTML = latestStories.map((story) => {
    const cover = story.image
      ? `<img class="review-cover" src="${escapeStoryHtml(story.image)}" alt="Story image for ${escapeStoryHtml(story.title)}">`
      : `<div class="review-cover missing" aria-hidden="true">${escapeStoryHtml(story.number)}</div>`;
    const excerpt = story.excerpt;
    return `<article class="review-card story-card">
      ${cover}
      <div class="review-copy">
        <p class="review-date">${escapeStoryHtml(story.date)}</p>
        <h4>${escapeStoryHtml(story.title)}</h4>
        <p class="review-excerpt">${escapeStoryHtml(excerpt)}</p>
        <a class="review-detail-link" href="story-${story.number}.html">കൂടുതൽ വായിക്കുക <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
  }).join('');
}

const storyPageList = document.querySelector('#story-page-list');
if (storyPageList && window.storyData.length) {
  const allStories = window.storyData.slice().reverse();
  const storyPaginations = [document.querySelector('#story-pagination-top'), document.querySelector('#story-pagination')].filter(Boolean);
  const storySearch = document.querySelector('#story-search');
  const pageSize = 10;
  let currentPage = 1;
  const renderStoryPage = () => {
    const keywords = (storySearch?.value || '').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const filteredStories = allStories.filter((story) => {
      const title = story.title.toLocaleLowerCase();
      return keywords.every((keyword) => title.includes(keyword));
    });
    const pageCount = Math.ceil(filteredStories.length / pageSize);
    currentPage = Math.min(currentPage, Math.max(pageCount, 1));
    const start = (currentPage - 1) * pageSize;
    storyPageList.innerHTML = filteredStories.slice(start, start + pageSize).map((story) => {
      const cover = story.image
        ? `<img class="listing-cover" src="${escapeStoryHtml(story.image)}" alt="Story image for ${escapeStoryHtml(story.title)}">`
        : `<div class="listing-cover missing" aria-hidden="true">${escapeStoryHtml(story.number)}</div>`;
      return `<article class="listing-card">
        ${cover}
        <div class="listing-copy">
          <p class="listing-date">${escapeStoryHtml(story.date)}</p>
          <h2>${escapeStoryHtml(story.title)}</h2>
          <p class="listing-excerpt">${escapeStoryHtml(story.excerpt)}</p>
          <a class="listing-details-link" href="story-${story.number}.html">കൂടുതൽ വായിക്കുക <span aria-hidden="true">→</span></a>
        </div>
      </article>`;
    }).join('') || '<p class="list-empty">പൊരുത്തമുള്ള ഫലങ്ങളില്ല.</p>';
    storyPaginations.forEach((storyPagination) => {
      storyPagination.innerHTML = Array.from({length: pageCount}, (_, index) => {
        const number = index + 1;
        return `<button type="button" class="page-number${number === currentPage ? ' current' : ''}" aria-label="Page ${number}"${number === currentPage ? ' aria-current="page"' : ''}>${number}</button>`;
      }).join('');
      storyPagination.querySelectorAll('button').forEach((button) => {
        button.addEventListener('click', () => { currentPage = Number(button.textContent); renderStoryPage(); });
      });
    });
  };
  storySearch?.addEventListener('input', () => { currentPage = 1; renderStoryPage(); });
  renderStoryPage();
}

const storyArticle = document.querySelector('#story-detail');
if (storyArticle && window.storyData.length) {
  const pathMatch = window.location.pathname.match(/story-(\d+)\.html$/);
  const requestedId = Number(new URLSearchParams(window.location.search).get('id')) || (pathMatch ? Number(pathMatch[1]) : 0);
  const ordered = window.storyData.slice().reverse();
  const index = ordered.findIndex((story) => story.number === requestedId);
  const currentIndex = index < 0 ? 0 : index;
  const story = ordered[currentIndex];
  document.querySelector('#story-title').textContent = story.title;
  document.querySelector('#story-date').textContent = story.date;
  document.querySelector('#story-crumb').textContent = story.title;
  const image = document.querySelector('#story-image');
  if (story.image) {
    image.src = story.image;
    image.alt = `Story image for ${story.title}`;
  } else { image.hidden = true; }
  const previous = document.querySelector('#story-previous');
  const next = document.querySelector('#story-next');
  const setStoryLink = (link, item, label) => {
    if (!item) { link.hidden = true; return; }
    link.href = `story-${item.number}.html`;
    link.querySelector('.article-nav-label').textContent = label;
    link.querySelector('.article-nav-title').textContent = item.title;
  };
  setStoryLink(previous, ordered[currentIndex + 1], 'മുൻ കഥ');
  setStoryLink(next, ordered[currentIndex - 1], 'അടുത്ത കഥ');
}
