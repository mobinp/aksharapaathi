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
    "title": "#കഥകൾ",
    "image": "assets/stories/story_8.jpg",
    "excerpt": "ആ നനഞ്ഞ കുഞ്ഞു കൈകൾ ദിവ്യ ഇന്നും ഓഫീസിൽ നിന്നും ഇറങ്ങാൻ താമസിച്ചു. ഇനി ഗൗരിമോളുടെ പിണങ്ങിയ മുഖം കാണണല്ലോന്ന് ഓർത്തപ്പോൾ അവൾക്കു സങ്കടം വന്നു. നേരത്തെ ഓർഡർ ചെയ്ത കേക്ക് എത്തിയിട്ടുണ്ടാകും. അത…"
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
    "image": "",
    "excerpt": "വിയറ്റ്നാമിലോട്ട് ഇത്തവണ യാത്ര പോകാമെന്നു യാദൃശ്ചികമായി തീരുമാനിച്ചതാണേലും അനവധി പോരാട്ടങ്ങളുടെ ചരിത്രമുറങ്ങുന്ന ഈ രാജ്യം എനിക്ക് ഇഷ്ടപ്പെടുമെന്ന് എന്തോ എന്റെ മനസ് അപ്പോഴേ ഉറപ്പിച്ചിരുന്നു.…"
  },
  {
    "number": 16,
    "date": "07.12.23",
    "title": "രുചിയോർമകൾ",
    "image": "",
    "excerpt": "എന്റെ ഭക്ഷണഇഷ്ടങ്ങൾ അച്ഛയുമായി അഭേദ്യമായി ബന്ധപ്പെട്ടു കിടക്കുന്നു..കുഞ്ഞുന്നാളിലെ ഭക്ഷണ ഓർമ തുടങ്ങുന്നത് മുവാറ്റുപുഴയിൽ ഉണ്ടായിരുന്ന ഹോട്ടൽ ത്രിവേണിയിൽ നിന്നാണ്... സ്കൂൾ വിട്ടു എന്നെയും കൂട…"
  },
  {
    "number": 17,
    "date": "09.06.24",
    "title": "ശരത്കാല പുഷ്പങ്ങൾ",
    "image": "assets/stories/story_17.jpg",
    "excerpt": "ഇന്നത്തെ വല്യ പെരുമഴപെയ്ത്തിൽ വായിച്ചു തീർത്ത പുസ്തകം. ഒരു സാധാരണ മനുഷ്യന്റെ ജീവിതം അതിഭാവുകത്വം കൂടാതെ വരച്ചു വെച്ചിരിക്കുന്നു. അതിൽ ബാല്യ കൗമാര യൗവ്വന കാലഘട്ടങ്ങൾ കടന്നു വരുന്നു. പ്രണയവും…"
  },
  {
    "number": 18,
    "date": "08.03.25",
    "title": "ജ്യോതിർഗമയ",
    "image": "assets/stories/story_18.jpg",
    "excerpt": "രോഗികളുടെ തിരക്കൊഴിഞ്ഞ നേരത്ത് ആണ് മേശപ്പുറത്തു ഇരിക്കുന്ന കൊറിയർ ശ്രദ്ധയിൽ പെട്ടത്. തുറന്നു നോക്കിയപ്പോൾ പ്രകാശം നിറഞ്ഞ കണ്ണുകളോട് കൂടിയ ഒരു പെൺകുട്ടിയുടെ കവർ ചിത്രം ഉള്ള ഒരു പുസ്തകം ആയിരുന…"
  },
  {
    "number": 19,
    "date": "22.11.25",
    "title": "പ്രൈവറ്റ്",
    "image": "assets/stories/story_19.jpg",
    "excerpt": "വീട്ടിൽ ഇരുന്നു ഒരു സിനിമ മുഴുവൻ ആയി കാണുക എന്നുള്ളത് ഇപ്പോൾ ഒരു അപൂർവ കാര്യം ആയി തീർന്നിരിക്കുന്നു. രണ്ടു മണിക്കൂർ വിലപ്പെട്ട സമയം ആയ കൊണ്ടു അത്രക്കും താല്പര്യം ജനിപ്പിക്കാത്ത ചിത്രങ്ങൾ ഒന്…"
  },
  {
    "number": 20,
    "date": "24.10.26",
    "title": "ഋതു",
    "image": "assets/stories/story_20.jpg",
    "excerpt": "മനുഷ്യാവസ്ഥയുടെ ഋതുക്കൾ വളരെ ഹൃദയസ്പർശിയായി പറഞ്ഞു വെച്ചിരിക്കുന്നു ഋതു എന്ന കഥയിൽ ശ്രീ സുസ്മേഷ് ചന്ദ്രോത്ത്. യൗവനത്തിൽ എല്ലാ ഋതുക്കളും കണ്ട കഥയിലെ രാമനും ഒന്നും കാണാൻ കഴിയാതിരുന്ന സീതയും വാ…"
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
